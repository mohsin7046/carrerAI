import React from 'react';
import { BrainCircuit, Compass, Cpu, Route, ShieldCheck, Trophy, Sparkles, Code, ArrowRight } from 'lucide-react';

export default function LandingPage({ setCurrentPage, onOpenAuth }) {
  return (
    <div className="fade-in" style={{ paddingBottom: '80px' }}>
      
      {/* 1. Hero Section */}
      <header style={{
        padding: '80px 20px',
        maxWidth: '1280px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1.2fr 1fr',
        gap: '40px',
        alignItems: 'center'
      }} className="hero-grid">
        <div>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(109, 93, 252, 0.1)',
            border: '1px solid rgba(109, 93, 252, 0.2)',
            padding: '6px 16px',
            borderRadius: '100px',
            color: 'var(--primary)',
            fontSize: '0.85rem',
            fontWeight: '600',
            marginBottom: '20px'
          }}>
            <Sparkles size={14} />
            <span>Next-Gen AI Personality & Skill Engine</span>
          </div>

          <h1 style={{
            fontSize: '3.6rem',
            fontWeight: '800',
            lineHeight: '1.15',
            letterSpacing: '-1.5px',
            marginBottom: '24px'
          }}>
            Find Your Perfect <br />
            <span className="gradient-text">Career Path</span> with AI
          </h1>

          <p style={{
            color: 'var(--text-secondary)',
            fontSize: '1.15rem',
            lineHeight: '1.6',
            marginBottom: '35px',
            maxWidth: '540px'
          }}>
            Analyze your skills, personality, interests, and academic background to discover high-paying careers built for your future.
          </p>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => onOpenAuth('signup')}>
              Get Started Free <ArrowRight size={16} />
            </button>
            <button className="btn btn-secondary" onClick={() => onOpenAuth('signup')}>
              Take Assessment
            </button>
          </div>

          {/* User Count / Social Validation */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '40px' }}>
            <div style={{ display: 'flex', marginRight: '-8px' }}>
              {[1, 2, 3, 4].map(i => (
                <div key={i} style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  border: '2px solid var(--bg-deep)',
                  background: `linear-gradient(135deg, var(--primary) ${i*20}%, var(--cyan) 100%)`,
                  marginLeft: i > 1 ? '-8px' : '0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.65rem',
                  fontWeight: 'bold'
                }}>
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Trusted by <span style={{ color: '#fff', fontWeight: '600' }}>15,000+ graduates</span> & professionals globally.
            </p>
          </div>
        </div>

        {/* Visual Mockup Column */}
        <div style={{ position: 'relative' }} className="hero-visual">
          <div className="glass-card pulse-glow" style={{
            position: 'relative',
            padding: '24px',
            borderRadius: '24px',
            overflow: 'hidden',
            aspectRatio: '1.1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'radial-gradient(circle at center, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.9) 100%)'
          }}>
            {/* Interactive Grid Network Visual */}
            <div style={{
              position: 'absolute',
              width: '280px',
              height: '280px',
              border: '2px dashed rgba(109, 93, 252, 0.15)',
              borderRadius: '50%',
              animation: 'spin 40s linear infinite'
            }} />
            <div style={{
              position: 'absolute',
              width: '180px',
              height: '180px',
              border: '1px dashed rgba(6, 182, 212, 0.2)',
              borderRadius: '50%',
              animation: 'spin 20s linear infinite reverse'
            }} />

            {/* AI Brain Center Icon */}
            <div style={{
              background: 'linear-gradient(135deg, var(--indigo) 0%, var(--primary) 100%)',
              padding: '25px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 40px rgba(109, 93, 252, 0.6)',
              zIndex: 5
            }}>
              <BrainCircuit size={50} className="text-white" />
            </div>

            {/* Floating Career Match Cards */}
            <div className="glass-card" style={{
              position: 'absolute',
              top: '30px',
              right: '-10px',
              padding: '12px 18px',
              borderRadius: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              zIndex: 10,
              background: 'rgba(30,41,59,0.85)',
              transform: 'rotate(5deg)'
            }}>
              <Trophy size={16} style={{ color: 'var(--cyan)' }} />
              <div>
                <p style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>AI Engineer</p>
                <span style={{ fontSize: '0.65rem', color: 'var(--success)' }}>96% DNA Match</span>
              </div>
            </div>

            <div className="glass-card" style={{
              position: 'absolute',
              bottom: '40px',
              left: '-20px',
              padding: '12px 18px',
              borderRadius: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              zIndex: 10,
              background: 'rgba(30,41,59,0.85)',
              transform: 'rotate(-6deg)'
            }}>
              <Sparkles size={16} style={{ color: 'var(--primary)' }} />
              <div>
                <p style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>Data Scientist</p>
                <span style={{ fontSize: '0.65rem', color: 'var(--cyan)' }}>92% DNA Match</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Key Features Highlights Section */}
      <section style={{ maxWidth: '1280px', margin: '80px auto 0 auto', padding: '0 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: '800' }}>Engineered for Career Intelligence</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '8px' }}>We combine advanced psychology and industry data models to predict matches.</p>
        </div>

        <div className="grid-3">
          <div className="glass-card" style={{ padding: '30px' }}>
            <div style={{ background: 'rgba(109, 93, 252, 0.1)', padding: '12px', borderRadius: '12px', width: 'fit-content', color: 'var(--primary)', marginBottom: '20px' }}>
              <BrainCircuit size={24} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '10px' }}>Personality Intelligence</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>We evaluate behavioral instincts, interests, and MBTI characteristics to trace natural career suitability.</p>
          </div>

          <div className="glass-card" style={{ padding: '30px' }}>
            <div style={{ background: 'rgba(6, 182, 212, 0.1)', padding: '12px', borderRadius: '12px', width: 'fit-content', color: 'var(--cyan)', marginBottom: '20px' }}>
              <Compass size={24} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '10px' }}>Skill Gap Detection</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Analyzes target industries to compare your technical and soft skill sets against real-world job requirements.</p>
          </div>

          <div className="glass-card" style={{ padding: '30px' }}>
            <div style={{ background: 'rgba(139, 92, 246, 0.1)', padding: '12px', borderRadius: '12px', width: 'fit-content', color: 'var(--purple-light)', marginBottom: '20px' }}>
              <Route size={24} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '10px' }}>Career Roadmap</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Generates step-by-step learning schedules mapping courses, certifications, and project milestones.</p>
          </div>
        </div>
      </section>

      {/* 3. Success Statistics Banner */}
      <section style={{
        background: 'linear-gradient(90deg, rgba(79, 70, 229, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)',
        borderY: '1px solid var(--border-glass)',
        padding: '50px 20px',
        margin: '100px 0',
        textAlign: 'center'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '20px'
        }} className="grid-2">
          <div>
            <h3 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--cyan)' }}>96%</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>User Match Accuracy</p>
          </div>
          <div>
            <h3 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--primary)' }}>40%</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Salary Increase Average</p>
          </div>
          <div>
            <h3 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--cyan)' }}>15K+</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Users Guided Globally</p>
          </div>
          <div>
            <h3 style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--purple-light)' }}>100+</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>AI Matched Career Types</p>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; text-align: center; }
          .hero-visual { display: flex; justify-content: center; }
          .hero-visual > div { width: 100%; max-width: 400px; }
          h1 { font-size: 2.5rem !important; }
        }
      `}</style>
    </div>
  );
}
