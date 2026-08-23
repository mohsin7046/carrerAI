import React from 'react';
import { 
  Trophy, Compass, Sparkles, TrendingUp, AlertTriangle, 
  ArrowRight, ShieldAlert, CheckCircle2, ChevronRight, Activity 
} from 'lucide-react';

export default function DashboardPage({ profile, matches, setCurrentPage }) {
  // Find highest match
  const topMatch = matches && matches.length > 0 ? matches[0] : {
    career_name: 'AI System Specialist',
    match_percentage: 95,
    salary_range: '$105k - $160k',
    demand_level: 'High',
    growth_potential: '+35%'
  };

  const currentSkills = profile?.skills || ['Python', 'SQL', 'Problem Solving'];
  const profileStrength = profile?.assessment_completed ? 85 : 20;

  // Render circular indicator using standard SVG
  const radius = 50;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  const score = topMatch.match_percentage;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      {/* 1. Welcome Header Banner */}
      <div className="glass-card" style={{
        background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.15) 0%, rgba(6, 182, 212, 0.1) 100%)',
        padding: '30px',
        borderRadius: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '8px' }}>
            Welcome back, <span className="gradient-text">{profile?.full_name || 'Future Expert'}</span>!
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '600px' }}>
            {profile?.assessment_completed 
              ? `Your AI Career Blueprint is fully updated. Your highest match index is currently ${topMatch.career_name} at ${topMatch.match_percentage}%.`
              : "Complete your Career DNA assessment to unlock custom AI matches, roadmaps, and chat coaching."
            }
          </p>
        </div>

        {/* Profile Strength Indicator */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', minWidth: '180px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: '600' }}>
            <span>Profile Strength</span>
            <span style={{ color: 'var(--cyan)' }}>{profileStrength}%</span>
          </div>
          <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden' }}>
            <div style={{ width: `${profileStrength}%`, height: '100%', background: 'linear-gradient(90deg, var(--primary) 0%, var(--cyan) 100%)' }} />
          </div>
          {!profile?.assessment_completed && (
            <button 
              onClick={() => setCurrentPage('assessment')}
              style={{
                background: 'none', border: 'none', color: 'var(--cyan)', cursor: 'pointer',
                fontWeight: 'bold', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px',
                marginTop: '4px', padding: 0
              }}
            >
              Finish Assessment <ChevronRight size={14} />
            </button>
          )}
        </div>
      </div>

      {/* 2. Key Metrics Widgets Row */}
      <div className="grid-3">
        
        {/* Widget 1: Circular Match Score gauge */}
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '24px' }}>
          <div style={{ position: 'relative', width: '120px', height: '120px', flexShrink: 0 }}>
            <svg width="120" height="120" viewBox="0 0 120 120" style={{ transform: 'rotate(-90deg)' }}>
              <circle cx="60" cy="60" r={radius} fill="transparent" stroke="rgba(255,255,255,0.03)" strokeWidth={strokeWidth} />
              <circle 
                cx="60" 
                cy="60" 
                r={radius} 
                fill="transparent" 
                stroke="var(--cyan)" 
                strokeWidth={strokeWidth} 
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                style={{ transition: 'stroke-dashoffset 0.8s ease' }}
              />
            </svg>
            <div style={{
              position: 'absolute', top: 0, left: 0, width: '120px', height: '120px',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              zIndex: 2
            }}>
              <span style={{ fontSize: '1.6rem', fontWeight: '800' }}>{score}%</span>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Match Score</span>
            </div>
          </div>
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: '800' }}>Highest Fit</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '600', marginTop: '4px' }}>{topMatch.career_name}</p>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Salary range: {topMatch.salary_range}</span>
          </div>
        </div>

        {/* Widget 2: Top Strengths Panel */}
        <div className="glass-card" style={{ padding: '24px' }}>
          <h4 style={{ fontSize: '1rem', fontWeight: '800', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={16} className="text-cyan" /> Core Strengths
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { name: 'Analytical Thinking', score: '90%' },
              { name: 'Technical Adaptability', score: '85%' },
              { name: 'System Troubleshooting', score: '80%' }
            ].map((strength, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>{strength.name}</span>
                <span style={{ fontWeight: 'bold', color: 'var(--primary)' }}>{strength.score}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Widget 3: Industry Demand & Job Forecasts */}
        <div className="glass-card" style={{ padding: '24px' }}>
          <h4 style={{ fontSize: '1rem', fontWeight: '800', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TrendingUp size={16} className="text-cyan" /> Market Insight
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Target Industry Demand</span>
              <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>{topMatch.demand_level}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Growth Forecast</span>
              <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{topMatch.growth_potential}</span>
            </div>
            
            {/* Tiny growth trend line (SVG) */}
            <div style={{ marginTop: '5px' }}>
              <svg width="100%" height="24" viewBox="0 0 100 24" style={{ overflow: 'visible' }}>
                <path d="M 0 20 Q 25 15 50 10 T 100 2" fill="none" stroke="var(--primary)" strokeWidth="2" />
                <circle cx="100" cy="2" r="3" fill="var(--cyan)" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Recommended Careers & Action Cards Grid */}
      <div className="grid-2">
        {/* Career Matches List */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-glass)', paddingBottom: '12px' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '800' }}>Matched Careers</h3>
            <button 
              onClick={() => setCurrentPage('matches')}
              style={{ background: 'none', border: 'none', color: 'var(--cyan)', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 'bold' }}
            >
              See All
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {matches && matches.length > 0 ? (
              matches.slice(0, 3).map((match, index) => (
                <div 
                  key={index} 
                  className="glass-card"
                  onClick={() => setCurrentPage('matches')}
                  style={{
                    padding: '12px 16px',
                    borderRadius: '10px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: 'rgba(255,255,255,0.02)',
                    cursor: 'pointer'
                  }}
                >
                  <div>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: '700' }}>{match.career_name}</h4>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Salary: {match.salary_range}</span>
                  </div>
                  <span style={{
                    color: 'var(--success)',
                    fontSize: '0.85rem',
                    fontWeight: 'bold',
                    background: 'rgba(16,185,129,0.1)',
                    padding: '4px 10px',
                    borderRadius: '100px'
                  }}>
                    {match.match_percentage}% Match
                  </span>
                </div>
              ))
            ) : (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', padding: '10px 0' }}>Submit your assessment to generate matches.</p>
            )}
          </div>
        </div>

        {/* Quick Actions Panel */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ borderBottom: '1px solid var(--border-glass)', paddingBottom: '12px' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: '800' }}>AI Toolkit Quick Actions</h3>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <button 
              className="glass-card" 
              onClick={() => setCurrentPage('ai-coach')}
              style={{
                textAlign: 'left', cursor: 'pointer', background: 'rgba(255,255,255,0.02)', display: 'flex',
                flexDirection: 'column', gap: '8px', padding: '16px', border: '1px solid var(--border-glass)', borderRadius: '12px',
                color: '#fff'
              }}
            >
              <Activity size={18} className="text-cyan" />
              <span style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>Chat AI Coach</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Get resume and learning tips.</span>
            </button>

            <button 
              className="glass-card" 
              onClick={() => setCurrentPage('resume-analyzer')}
              style={{
                textAlign: 'left', cursor: 'pointer', background: 'rgba(255,255,255,0.02)', display: 'flex',
                flexDirection: 'column', gap: '8px', padding: '16px', border: '1px solid var(--border-glass)', borderRadius: '12px',
                color: '#fff'
              }}
            >
              <Trophy size={18} className="text-purple" />
              <span style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>Scan Resume</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Analyze ATS compatibility.</span>
            </button>

            <button 
              className="glass-card" 
              onClick={() => setCurrentPage('interview-prep')}
              style={{
                textAlign: 'left', cursor: 'pointer', background: 'rgba(255,255,255,0.02)', display: 'flex',
                flexDirection: 'column', gap: '8px', padding: '16px', border: '1px solid var(--border-glass)', borderRadius: '12px',
                color: '#fff'
              }}
            >
              <Compass size={18} style={{ color: 'var(--warning)' }} />
              <span style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>Mock Interview</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Train answering technical Qs.</span>
            </button>

            <button 
              className="glass-card" 
              onClick={() => setCurrentPage('roadmap')}
              style={{
                textAlign: 'left', cursor: 'pointer', background: 'rgba(255,255,255,0.02)', display: 'flex',
                flexDirection: 'column', gap: '8px', padding: '16px', border: '1px solid var(--border-glass)', borderRadius: '12px',
                color: '#fff'
              }}
            >
              <TrendingUp size={18} style={{ color: 'var(--success)' }} />
              <span style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>View Roadmap</span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Check learning milestones.</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
