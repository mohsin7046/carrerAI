import React from 'react';
import { ArrowLeft, BookOpen, Clock, Code, DollarSign, HelpCircle, Layers, Sparkles, TrendingUp } from 'lucide-react';

export default function CareerDetailsPage({ career, onBack, onGenerateRoadmap, activeRoadmapNames }) {
  if (!career) return null;

  const hasRoadmap = activeRoadmapNames.includes(career.career_name);

  // Simulated static details based on career title for premium display
  const responsibilities = [
    "Design and optimize high-performance software modules and server models.",
    "Collaborate with product designers and engineering teams to establish features.",
    "Debug performance issues and analyze query index speed.",
    "Conduct code reviews and write clean integration test suits."
  ];

  const tools = ["Git & GitHub", "Visual Studio Code", "Docker Containers", "PostgreSQL Databases", "REST Client Testing"];

  const certifications = [
    `AWS certified Solutions architect - Professional`,
    `Google Cloud Professional engineer`,
    `${career.career_name} Specialization certificate (Coursera)`
  ];

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      {/* Back button */}
      <div>
        <button 
          onClick={onBack}
          style={{
            background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', fontWeight: '600'
          }}
        >
          <ArrowLeft size={16} /> Back to Career Matches
        </button>
      </div>

      {/* Hero Header Card */}
      <div className="glass-card" style={{
        background: 'linear-gradient(135deg, rgba(109, 93, 252, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)',
        padding: '40px 30px',
        borderRadius: '24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        gap: '24px'
      }}>
        <div>
          <span style={{
            background: 'rgba(6, 182, 212, 0.1)',
            color: 'var(--cyan)',
            fontSize: '0.8rem',
            fontWeight: 'bold',
            padding: '4px 12px',
            borderRadius: '100px',
            marginBottom: '12px',
            display: 'inline-block'
          }}>
            {career.demand_level} Demand Profile
          </span>
          <h2 style={{ fontSize: '2.2rem', fontWeight: '800', marginBottom: '8px' }}>{career.career_name}</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', maxWidth: '700px', lineHeight: '1.6' }}>
            {career.description}
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', minWidth: '200px' }}>
          <div className="glass-card" style={{ padding: '16px', borderRadius: '12px', background: 'rgba(0,0,0,0.15)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Match Index</span>
            <span style={{ fontSize: '1.6rem', fontWeight: '800', color: 'var(--success)' }}>{career.match_percentage}%</span>
          </div>
          <button className="btn btn-primary" onClick={() => onGenerateRoadmap(career.career_name)}>
            {hasRoadmap ? 'View Roadmap' : 'Generate Career Roadmap'}
          </button>
        </div>
      </div>

      {/* Grid columns */}
      <div className="grid-3" style={{ alignItems: 'start' }}>
        {/* Left Col: Responsibilities & Certifications */}
        <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '24px' }} className="col-span-2">
          
          {/* Daily responsibilities */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Layers size={18} className="text-cyan" /> Primary Responsibilities
            </h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '14px', listStyleType: 'none' }}>
              {responsibilities.map((resp, i) => (
                <li key={i} style={{ display: 'flex', gap: '12px', fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  <span style={{ color: 'var(--cyan)', fontWeight: 'bold' }}>&#8226;</span>
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Certifications and training */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BookOpen size={18} className="text-cyan" /> Recommended Certifications
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {certifications.map((cert, idx) => (
                <div key={idx} style={{
                  padding: '12px 16px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-glass)',
                  borderRadius: '10px', fontSize: '0.9rem', color: 'var(--text-secondary)'
                }}>
                  {cert}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: Stats widget & Tools */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Career statistics info */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: '800', borderBottom: '1px solid var(--border-glass)', paddingBottom: '12px' }}>Career Forecasts</h4>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Salary Range</span>
              <span style={{ fontWeight: 'bold', fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '4px', color: '#fff', marginTop: '2px' }}>
                <DollarSign size={16} className="text-cyan" /> {career.salary_range}
              </span>
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Industry Growth Index</span>
              <span style={{ fontWeight: 'bold', fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--primary)', marginTop: '2px' }}>
                <TrendingUp size={16} /> {career.growth_potential}
              </span>
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Technical Skills Overlap</span>
              <span style={{ fontWeight: 'bold', fontSize: '1.15rem', color: 'var(--success)', display: 'block', marginTop: '2px' }}>
                High Overlap
              </span>
            </div>
          </div>

          {/* Tools & Workspace tags */}
          <div className="glass-card">
            <h4 style={{ fontSize: '1rem', fontWeight: '800', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Code size={16} className="text-cyan" /> Workspace Toolset
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {tools.map((t, idx) => (
                <span key={idx} style={{
                  padding: '4px 10px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-glass)',
                  borderRadius: '6px', fontSize: '0.8rem', color: 'var(--text-secondary)'
                }}>{t}</span>
              ))}
            </div>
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
