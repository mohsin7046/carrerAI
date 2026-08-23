import React from 'react';
import { Target, Compass, Eye, ShieldCheck, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="fade-in" style={{ maxWidth: '1280px', margin: '0 auto', padding: '60px 20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h1 style={{ fontSize: '2.8rem', fontWeight: '800' }}>
          About <span className="gradient-text">CareerDNA AI</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '10px', fontSize: '1.1rem' }}>
          Empowering the next generation of global talent through data-driven AI intelligence.
        </p>
      </div>

      <div className="grid-2" style={{ marginBottom: '80px' }}>
        <div className="glass-card" style={{ padding: '40px' }}>
          <div style={{ background: 'rgba(109, 93, 252, 0.1)', padding: '12px', borderRadius: '12px', width: 'fit-content', color: 'var(--primary)', marginBottom: '20px' }}>
            <Target size={24} />
          </div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '700', marginBottom: '15px' }}>Our Mission</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>
            To simplify the complex path of career planning. We leverage artificial intelligence to deliver customized, objective, and action-oriented roadmap blueprints that match individuals with jobs they will love and excel in.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '40px' }}>
          <div style={{ background: 'rgba(6, 182, 212, 0.1)', padding: '12px', borderRadius: '12px', width: 'fit-content', color: 'var(--cyan)', marginBottom: '20px' }}>
            <Eye size={24} />
          </div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '700', marginBottom: '15px' }}>Our Vision</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>
            A world where career changes and educational choices are not based on guess-work, but powered by precise psychological analysis, skill auditing, and real-time market data matching.
          </p>
        </div>
      </div>

      <section className="glass-card" style={{ padding: '50px', marginBottom: '80px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '30px' }}>Why CareerDNA AI?</h2>
        <div className="grid-3" style={{ textAlign: 'left' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={18} className="text-cyan" /> Secure & Private
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
              Your personality responses and academic scores are highly secured and analyzed exclusively to deliver career predictions.
            </p>
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Compass size={18} className="text-purple" /> Market Data Integration
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
              We continuously crawl active job boards, salary trends, and technology demand metrics to keep matches current.
            </p>
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Heart size={18} style={{ color: 'var(--danger)' }} /> Human Centered
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
              AI acts as the logic engine, but our prompts are designed by career strategists and psychologists to ensure recommendations support real-world growth.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
