import React from 'react';
import { Quote, Sparkles, TrendingUp, Briefcase } from 'lucide-react';

export default function SuccessStories() {
  const stories = [
    {
      name: 'Sarah Jenkins',
      before: 'Retail Manager',
      after: 'UX Designer',
      company: 'Canva',
      story: "I had zero design experience. CareerDNA's assessment recognized my high visual interest and spatial reasoning scores, suggesting UX Design. The learning roadmap was my complete curriculum. 8 months later, I landed an internship at Canva!",
      salary: '+85% Increase',
      metric: 'Transition in 8 months'
    },
    {
      name: 'Alex Rivera',
      before: 'CS Graduate',
      after: 'AI Platform Engineer',
      company: 'Scale AI',
      story: "As a fresh graduate, I was overwhelmed. The AI engine diagnosed that my programming skills lacked PyTorch experience for AI engineer positions. I completed the recommended certification resources and passed Scaled's interview!",
      salary: '$125,000 starting',
      metric: 'Closed 3 Skill Gaps'
    },
    {
      name: 'David Kim',
      before: 'Financial Analyst',
      after: 'Data Scientist',
      company: 'DraftKings',
      story: "I knew Python, but didn't know how to package projects. The AI coach critiqued my resume and suggested structure projects using AWS deployment. It completely optimized my interview preparation. Highly recommend!",
      salary: '+45% Increase',
      metric: 'Landed job in 60 days'
    }
  ];

  return (
    <div className="fade-in" style={{ maxWidth: '1280px', margin: '0 auto', padding: '60px 20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h1 style={{ fontSize: '2.8rem', fontWeight: '800' }}>
          Discover Real <span className="gradient-text">Career Transitions</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '10px' }}>
          See how students and career switchers reached their dream roles using CareerDNA AI.
        </p>
      </div>

      <div className="grid-3" style={{ marginBottom: '80px' }}>
        {stories.map((story, index) => (
          <div key={index} className="glass-card" style={{ padding: '30px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                <div style={{
                  background: 'rgba(109, 93, 252, 0.1)',
                  color: 'var(--primary)',
                  padding: '10px',
                  borderRadius: '12px'
                }}>
                  <Quote size={20} />
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{
                    background: 'rgba(16,185,129,0.1)',
                    color: 'var(--success)',
                    fontSize: '0.75rem',
                    fontWeight: 'bold',
                    padding: '4px 10px',
                    borderRadius: '100px',
                    display: 'inline-block'
                  }}>
                    {story.salary}
                  </span>
                </div>
              </div>

              <p style={{
                color: 'var(--text-secondary)',
                fontSize: '0.92rem',
                lineHeight: '1.6',
                fontStyle: 'italic',
                marginBottom: '24px'
              }}>
                "{story.story}"
              </p>
            </div>

            <div style={{ borderTop: '1px solid var(--border-glass)', paddingTop: '15px', marginTop: '15px' }}>
              <h4 style={{ fontWeight: '700', fontSize: '1rem' }}>{story.name}</h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                <span>{story.before}</span>
                <span className="text-cyan">&rarr;</span>
                <span style={{ color: '#fff', fontWeight: '500' }}>{story.after} at {story.company}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--cyan)', marginTop: '10px', fontWeight: '600' }}>
                <TrendingUp size={12} />
                <span>{story.metric}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
