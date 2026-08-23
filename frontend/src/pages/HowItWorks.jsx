import React from 'react';
import { ClipboardList, Sparkles, Target, Milestone, TrendingUp, ArrowRight } from 'lucide-react';

export default function HowItWorks({ onOpenAuth }) {
  const steps = [
    {
      step: 'Step 1',
      title: 'Complete AI Assessment',
      desc: 'Answer a 10-minute quiz about your core academic grades, daily passions, soft skills, and work preferences.',
      icon: ClipboardList,
      color: 'var(--primary)'
    },
    {
      step: 'Step 2',
      title: 'Analyze Skills & Personality',
      desc: 'Our engine maps your interests against MBTI indices and cross-evaluates your programming and communication skills.',
      icon: Sparkles,
      color: 'var(--cyan)'
    },
    {
      step: 'Step 3',
      title: 'AI Career Matching',
      desc: 'Discover matches across 100+ careers with exact match scores, salary charts, demand indexes, and AI explanations.',
      icon: Target,
      color: 'var(--purple-light)'
    },
    {
      step: 'Step 4',
      title: 'Generate Career Roadmap',
      desc: 'Receive a personalized, 0-24 month curriculum detailing courses, industry-grade projects, and credentials you need.',
      icon: Milestone,
      color: 'var(--primary)'
    },
    {
      step: 'Step 5',
      title: 'Track Growth',
      desc: 'Check your ATS score on the Resume Analyzer, complete mock interviews with AI scores, and audit your skill gap daily.',
      icon: TrendingUp,
      color: 'var(--cyan)'
    }
  ];

  return (
    <div className="fade-in" style={{ maxWidth: '1000px', margin: '0 auto', padding: '60px 20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h1 style={{ fontSize: '2.8rem', fontWeight: '800' }}>
          How <span className="gradient-text">CareerDNA AI</span> Works
        </h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '10px' }}>
          Our five-step cognitive framework to accelerate your career transition.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', position: 'relative' }}>
        {/* Timeline center line */}
        <div style={{
          position: 'absolute',
          left: '39px',
          top: '40px',
          bottom: '40px',
          width: '2px',
          background: 'linear-gradient(180deg, var(--primary) 0%, var(--cyan) 100%)',
          zIndex: 1
        }} className="timeline-line" />

        {steps.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="glass-card" style={{
              display: 'flex',
              gap: '24px',
              alignItems: 'flex-start',
              position: 'relative',
              zIndex: 2,
              background: 'rgba(30, 41, 59, 0.45)'
            }}>
              {/* Step Icon Badge */}
              <div style={{
                background: `linear-gradient(135deg, ${item.color} 0%, rgba(15,23,42,0.9) 100%)`,
                padding: '16px',
                borderRadius: '16px',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: `0 0 15px ${item.color}33`,
                border: '1px solid rgba(255,255,255,0.08)'
              }}>
                <Icon size={24} />
              </div>

              {/* Step Info */}
              <div style={{ flex: 1 }}>
                <span style={{
                  fontSize: '0.8rem',
                  fontWeight: '700',
                  color: item.color,
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  display: 'block',
                  marginBottom: '4px'
                }}>
                  {item.step}
                </span>
                <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '8px' }}>
                  {item.title}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <button className="btn btn-primary" onClick={() => onOpenAuth('signup')}>
          Start Your Assessment <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
