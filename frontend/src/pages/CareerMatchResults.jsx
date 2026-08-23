import React from 'react';
import { ShieldCheck, ArrowRight, DollarSign, BarChart, Sparkles, Filter, Search, Route } from 'lucide-react';

export default function CareerMatchResults({ matches, onSelectCareer, onGenerateRoadmap, activeRoadmapNames }) {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [minMatch, setMinMatch] = React.useState(0);
  const [selectedDemand, setSelectedDemand] = React.useState('All');

  // Filter logic
  const filteredMatches = (matches || []).filter(item => {
    const matchesSearch = item.career_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMatch = item.match_percentage >= minMatch;
    const matchesDemand = selectedDemand === 'All' || item.demand_level.toLowerCase() === selectedDemand.toLowerCase();
    return matchesSearch && matchesMatch && matchesDemand;
  });

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>
            AI Career <span className="gradient-text">Matching Index</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>
            Top careers matching your cognitive assessment and skills.
          </p>
        </div>
      </div>

      {/* Filters bar */}
      <div className="glass-card" style={{
        display: 'flex',
        gap: '20px',
        alignItems: 'center',
        flexWrap: 'wrap',
        padding: '16px 24px',
        borderRadius: '16px',
        background: 'rgba(30, 41, 59, 0.35)'
      }}>
        {/* Search */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1, minWidth: '200px', position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: '12px', color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            className="form-input" 
            placeholder="Search careers..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '36px' }}
          />
        </div>

        {/* Demand Filter */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Filter size={16} className="text-cyan" />
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Demand:</span>
          <select 
            className="form-input" 
            value={selectedDemand} 
            onChange={(e) => setSelectedDemand(e.target.value)}
            style={{ padding: '8px 12px', width: '130px', background: 'var(--bg-deep)' }}
          >
            <option value="All">All Levels</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
          </select>
        </div>

        {/* Min Match Score */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: '220px' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Min Match: {minMatch}%</span>
          <input 
            type="range" 
            min="0" 
            max="90" 
            step="10" 
            value={minMatch} 
            onChange={(e) => setMinMatch(Number(e.target.value))}
            style={{ flex: 1, accentColor: 'var(--primary)' }}
          />
        </div>
      </div>

      {/* Main Career Cards Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {filteredMatches.length === 0 ? (
          <div className="glass-card" style={{ textAlign: 'center', padding: '50px 20px' }}>
            <p style={{ color: 'var(--text-muted)' }}>No careers match your selected filter parameters.</p>
          </div>
        ) : (
          filteredMatches.map((career, index) => {
            const hasRoadmap = activeRoadmapNames.includes(career.career_name);
            return (
              <div 
                key={index} 
                className="glass-card" 
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 300px',
                  gap: '30px',
                  padding: '30px',
                  alignItems: 'center'
                }}
                className="career-match-card-grid"
              >
                {/* Information Column */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <h3 style={{ fontSize: '1.35rem', fontWeight: '800' }}>{career.career_name}</h3>
                    <span style={{
                      background: 'rgba(16, 185, 129, 0.1)',
                      color: 'var(--success)',
                      fontSize: '0.8rem',
                      fontWeight: '700',
                      padding: '4px 10px',
                      borderRadius: '100px'
                    }}>
                      {career.match_percentage}% DNA Match
                    </span>
                  </div>

                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6', marginBottom: '20px' }}>
                    {career.description}
                  </p>

                  {/* Skills tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
                    {career.required_skills.map((skill, sIdx) => (
                      <span key={sIdx} style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid var(--border-glass)',
                        borderRadius: '6px',
                        padding: '3px 8px',
                        fontSize: '0.78rem',
                        color: 'var(--text-secondary)'
                      }}>
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Detailed AI Explanation Panel */}
                  <div style={{
                    background: 'rgba(109, 93, 252, 0.05)',
                    borderLeft: '3px solid var(--primary)',
                    padding: '12px 16px',
                    borderRadius: '0 8px 8px 0',
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)'
                  }}>
                    <span style={{ fontWeight: 'bold', display: 'block', marginBottom: '4px', color: 'var(--primary)' }}>AI Matching Insight:</span>
                    {career.ai_explanation}
                  </div>
                </div>

                {/* Metrics & Action Column */}
                <div style={{
                  borderLeft: '1px solid var(--border-glass)',
                  paddingLeft: '30px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '20px'
                }} className="metrics-col">
                  {/* Salary, Demand, Growth */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Salary Estimate</span>
                      <span style={{ fontWeight: 'bold', fontSize: '1rem', color: '#fff' }}>{career.salary_range}</span>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Market Demand</span>
                      <span style={{ fontWeight: 'bold', fontSize: '1rem', color: 'var(--cyan)' }}>{career.demand_level}</span>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Growth Trend</span>
                      <span style={{ fontWeight: 'bold', fontSize: '1rem', color: 'var(--primary)' }}>{career.growth_potential}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
                    <button 
                      className="btn btn-primary"
                      onClick={() => onGenerateRoadmap(career.career_name)}
                      style={{ width: '100%', fontSize: '0.85rem' }}
                    >
                      <Route size={16} /> 
                      {hasRoadmap ? 'View Roadmap' : 'Generate Roadmap'}
                    </button>
                    <button 
                      className="btn btn-secondary" 
                      onClick={() => onSelectCareer(career)}
                      style={{ width: '100%', fontSize: '0.85rem' }}
                    >
                      Explore Career details &rarr;
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .career-match-card-grid { grid-template-columns: 1fr !important; }
          .metrics-col { border-left: none !important; padding-left: 0 !important; border-top: 1px solid var(--border-glass); paddingTop: 20px; }
        }
      `}</style>
    </div>
  );
}
