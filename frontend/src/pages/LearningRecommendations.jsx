import React from 'react';
import { BookOpen, Award, Compass, Video, Code, ShieldAlert, Sparkles } from 'lucide-react';

export default function LearningRecommendations({ matches }) {
  const selectedCareer = matches && matches.length > 0 ? matches[0].career_name : 'AI Engineer';

  // Simulated structured database of recommendations
  const categories = [
    {
      title: 'Recommended Courses',
      icon: BookOpen,
      color: 'var(--primary)',
      items: [
        { name: `Advanced ${selectedCareer} Specialization`, provider: 'Coursera / Stanford', duration: '3 Months', difficulty: 'Intermediate', score: '98%' },
        { name: `${selectedCareer} Bootcamp Blueprint`, provider: 'Udemy / Tech Academy', duration: '6 Weeks', difficulty: 'Beginner', score: '92%' }
      ]
    },
    {
      title: 'Industry Certifications',
      icon: Award,
      color: 'var(--cyan)',
      items: [
        { name: 'Google Career Professional Certificate', provider: 'Google', duration: '4 Months', difficulty: 'Intermediate', score: '95%' },
        { name: 'AWS Certified Developer - Associate', provider: 'Amazon Web Services', duration: '2 Months', difficulty: 'Advanced', score: '88%' }
      ]
    },
    {
      title: 'Practical Industry Projects',
      icon: Code,
      color: 'var(--purple-light)',
      items: [
        { name: `Build a Portfolio-Grade ${selectedCareer} App`, provider: 'CareerDNA Sandbox', duration: '3 Weeks', difficulty: 'Intermediate', score: '96%' },
        { name: 'Open-Source API Integration Sync', provider: 'GitHub Labs', duration: '2 Weeks', difficulty: 'Advanced', score: '85%' }
      ]
    },
    {
      title: 'YouTube & Book Assets',
      icon: Video,
      color: 'var(--danger)',
      items: [
        { name: `${selectedCareer} Crash Course 2026`, provider: 'freeCodeCamp YouTube', duration: '8 Hours', difficulty: 'Beginner', score: '94%' },
        { name: 'Clean Code & Architecture Design Pattern', provider: 'O\'Reilly Media (Book)', duration: '300 Pages', difficulty: 'Advanced', score: '90%' }
      ]
    }
  ];

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>
          AI Learning <span className="gradient-text">Engine</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>
          Highly tailored training programs to help you clear skill gaps for <span style={{ color: '#fff', fontWeight: 'bold' }}>{selectedCareer}</span>.
        </p>
      </div>

      {/* Grid of resource categories */}
      <div className="grid-2">
        {categories.map((cat, catIdx) => {
          const Icon = cat.icon;
          return (
            <div key={catIdx} className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ background: `${cat.color}15`, color: cat.color, padding: '8px', borderRadius: '8px', display: 'flex' }}>
                  <Icon size={18} />
                </div>
                {cat.title}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {cat.items.map((item, itemIdx) => (
                  <div 
                    key={itemIdx} 
                    style={{
                      padding: '16px', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--border-glass)',
                      borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      flexWrap: 'wrap', gap: '12px'
                    }}
                  >
                    <div>
                      <h4 style={{ fontSize: '0.9rem', fontWeight: '700', color: '#fff' }}>{item.name}</h4>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                        Provider: {item.provider} | Duration: {item.duration}
                      </p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{
                        fontSize: '0.75rem', color: item.difficulty === 'Advanced' ? 'var(--danger)' : item.difficulty === 'Intermediate' ? 'var(--warning)' : 'var(--success)',
                        background: 'rgba(255,255,255,0.02)', padding: '4px 8px', borderRadius: '4px', border: '1px solid var(--border-glass)'
                      }}>{item.difficulty}</span>

                      <span style={{
                        background: 'rgba(16, 185, 129, 0.1)',
                        color: 'var(--success)',
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        padding: '4px 10px',
                        borderRadius: '100px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}>
                        <Sparkles size={10} /> {item.score} Fit
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
