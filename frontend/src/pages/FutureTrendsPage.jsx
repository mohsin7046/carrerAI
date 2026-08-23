import React from 'react';
import { TrendingUp, Compass, Globe, Sparkles, DollarSign, Activity } from 'lucide-react';

export default function FutureTrendsPage() {
  const emergingCareers = [
    { title: 'Generative AI Systems Architect', industry: 'Artificial Intelligence', growth: '+450%', salary: '$160k - $240k', demand: 'Critical' },
    { title: 'Bioinformatics Analyst', industry: 'Biotech & HealthTech', growth: '+180%', salary: '$110k - $165k', demand: 'High' },
    { title: 'Smart Grid Sustainability Engineer', industry: 'CleanTech & Energy', growth: '+120%', salary: '$95k - $140k', demand: 'Medium-High' },
    { title: 'Robotics Orchestration Strategist', industry: 'Industrial Automation', growth: '+95%', salary: '$120k - $185k', demand: 'High' }
  ];

  const technologies = [
    { name: 'Agentic Workflows', status: 'Rapid Adoption', impact: 'High' },
    { name: 'Quantum Key Distribution', status: 'Emerging Research', impact: 'Medium' },
    { name: 'Bio-Computing Circuits', status: 'Experimental Phase', impact: 'Critical' }
  ];

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>
          Future Job <span className="gradient-text">Trends 2026-2030</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>
          Analyze predictive market forecasts, emerging tech stacks, and global industry demand indexes.
        </p>
      </div>

      <div className="grid-3" style={{ alignItems: 'start' }}>
        
        {/* Main emerging careers list (Span 2) */}
        <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '24px' }} className="col-span-2">
          
          {/* Emerging Careers Card */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={18} className="text-cyan" /> Top Emerging Career Paths
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {emergingCareers.map((c, idx) => (
                <div 
                  key={idx} 
                  style={{
                    padding: '16px 20px', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-glass)',
                    borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    flexWrap: 'wrap', gap: '16px'
                  }}
                >
                  <div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#fff' }}>{c.title}</h4>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Industry: {c.industry} | Demand: {c.demand}</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Salary Range</span>
                      <span style={{ fontWeight: 'bold', fontSize: '0.9rem', color: '#fff' }}>{c.salary}</span>
                    </div>
                    <span style={{
                      background: 'rgba(16, 185, 129, 0.1)',
                      color: 'var(--success)',
                      fontWeight: 'bold',
                      fontSize: '0.85rem',
                      padding: '4px 12px',
                      borderRadius: '100px'
                    }}>
                      {c.growth} Growth
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Salary Forecast (SVG Graph) */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingUp size={18} className="text-cyan" /> Tech Salary Forecast Indices
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginBottom: '20px' }}>Average compound salary projection indices mapped over the next 5 years (2026 - 2030).</p>

            {/* SVG line chart */}
            <div style={{ background: 'rgba(0,0,0,0.15)', padding: '20px', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
              <svg width="100%" height="150" viewBox="0 0 500 150" style={{ overflow: 'visible' }}>
                {/* Horizontal grid lines */}
                <line x1="0" y1="30" x2="500" y2="30" stroke="rgba(255,255,255,0.03)" />
                <line x1="0" y1="70" x2="500" y2="70" stroke="rgba(255,255,255,0.03)" />
                <line x1="0" y1="110" x2="500" y2="110" stroke="rgba(255,255,255,0.03)" />
                
                {/* AI / Data index line */}
                <path d="M 0 120 Q 125 100 250 60 T 500 15" fill="none" stroke="var(--cyan)" strokeWidth="3" />
                
                {/* General Software index line */}
                <path d="M 0 130 Q 125 115 250 90 T 500 50" fill="none" stroke="var(--primary)" strokeWidth="2" />

                {/* Circles for values */}
                <circle cx="500" cy="15" r="4" fill="var(--cyan)" />
                <circle cx="500" cy="50" r="4" fill="var(--primary)" />

                {/* Legend Labels */}
                <text x="10" y="24" fill="var(--cyan)" fontSize="9" fontWeight="bold">AI & DATA SCI (CAGR +18.2%)</text>
                <text x="10" y="44" fill="var(--primary)" fontSize="9" fontWeight="bold">SWE & SYSENG (CAGR +9.5%)</text>
              </svg>
            </div>
          </div>

        </div>

        {/* Right side widgets: Technologies & Global Opportunities */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Tech trends */}
          <div className="glass-card">
            <h4 style={{ fontSize: '1rem', fontWeight: '800', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Activity size={16} className="text-cyan" /> Tech Trends
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {technologies.map((t, idx) => (
                <div key={idx} style={{ paddingBottom: '10px', borderBottom: '1px solid var(--border-glass)', fontSize: '0.85rem' }}>
                  <span style={{ fontWeight: 'bold', color: '#fff' }}>{t.name}</span>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                    <span>Status: {t.status}</span>
                    <span style={{ color: t.impact === 'Critical' ? 'var(--danger)' : 'var(--cyan)' }}>Impact: {t.impact}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Global Opportunities */}
          <div className="glass-card">
            <h4 style={{ fontSize: '1rem', fontWeight: '800', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Globe size={16} className="text-cyan" /> Global Distribution
            </h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', lineHeight: '1.6' }}>
              Remote roles are expanding in Europe, Canada, and Japan for cybersecurity and AI model integration assets. Over 45% of emerging listings support full remote operations.
            </p>
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 1024px) {
          .col-span-2 { grid-column: span 3 !important; }
        }
      `}</style>
    </div>
  );
}
