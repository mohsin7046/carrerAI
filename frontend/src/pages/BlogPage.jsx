import React from 'react';
import { Calendar, User, Clock, ArrowRight } from 'lucide-react';

export default function BlogPage() {
  const posts = [
    {
      title: 'Top AI & Machine Learning Roles for 2026',
      excerpt: 'Discover which skills (LLMs, Agentic Architectures) are witnessing immediate, critical shortages globally.',
      category: 'AI Careers',
      date: 'Aug 12, 2026',
      author: 'Dr. Evelyn Carter',
      readTime: '5 min read'
    },
    {
      title: 'Demystifying ATS: How Resume Scanners Evaluate Your Skills',
      excerpt: 'Learn the primary scoring parameters used by Modern ATS parsers and how to optimize section keywords.',
      category: 'Interview Tips',
      date: 'Aug 08, 2026',
      author: 'Marcus Vance',
      readTime: '6 min read'
    },
    {
      title: 'The Shift to Hybrid: How Product Managers are Adapting',
      excerpt: 'An analysis of changes in software lifecycle tools, agile processes, and collaboration metrics.',
      category: 'Technology Trends',
      date: 'Jul 28, 2026',
      author: 'Sarah Jenkins',
      readTime: '4 min read'
    }
  ];

  return (
    <div className="fade-in" style={{ maxWidth: '1280px', margin: '0 auto', padding: '60px 20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h1 style={{ fontSize: '2.8rem', fontWeight: '800' }}>
          Career Intelligence <span className="gradient-text">Blog</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '10px' }}>
          Stay updated on emerging careers, recruitment changes, and AI technology updates.
        </p>
      </div>

      <div className="grid-3" style={{ marginBottom: '80px' }}>
        {posts.map((post, idx) => (
          <div key={idx} className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <span style={{
                background: 'rgba(109, 93, 252, 0.1)',
                color: 'var(--primary)',
                fontSize: '0.75rem',
                fontWeight: '700',
                padding: '4px 12px',
                borderRadius: '100px',
                display: 'inline-block',
                marginBottom: '15px'
              }}>
                {post.category}
              </span>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '700', lineHeight: '1.4', marginBottom: '12px' }}>
                {post.title}
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: '1.6', marginBottom: '20px' }}>
                {post.excerpt}
              </p>
            </div>

            <div>
              <div style={{ display: 'flex', gap: '15px', fontSize: '0.75rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border-glass)', paddingTop: '15px', marginBottom: '15px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={12} /> {post.date}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={12} /> {post.readTime}</span>
              </div>
              <button style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--cyan)',
                fontWeight: 'bold',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.85rem'
              }}>
                Read Full Article <ArrowRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
