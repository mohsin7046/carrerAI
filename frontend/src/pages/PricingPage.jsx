import React from 'react';
import { Check, HelpCircle } from 'lucide-react';

export default function PricingPage({ onOpenAuth }) {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      desc: 'Discover your core profiles and base matching metrics.',
      features: [
        'Standard Personality Assessment',
        'Top 3 Career Match Matches',
        'Basic Skill Gap Overview',
        'Standard Blog Resources Access'
      ],
      cta: 'Start Free',
      popular: false,
      color: 'var(--text-muted)'
    },
    {
      name: 'Pro',
      price: '$19',
      period: 'month',
      desc: 'Perfect for graduates and transition professionals.',
      features: [
        'Detailed MBTI & Skill Analysis',
        'Top 10 Career Matches with AI Explanation',
        'Personalized 0-24 Month Roadmap Generator',
        'AI Career Coach (50 messages / month)',
        'Resume ATS scoring (5 uploads / month)',
        '3 Mock Interview Sessions with scores'
      ],
      cta: 'Go Pro',
      popular: true,
      color: 'var(--primary)'
    },
    {
      name: 'Premium',
      price: '$49',
      period: 'month',
      desc: 'Complete high-fidelity intelligence for career candidates.',
      features: [
        'Unlimited AI Career Coach queries',
        'Unlimited Resume ATS Scoring & Keyword matches',
        'Unlimited AI Mock Interviews with speech analysis',
        '1-on-1 career counselor sync (1 per month)',
        'Skill certification partner voucher (10% off)',
        'Priority feature beta access'
      ],
      cta: 'Upgrade Premium',
      popular: false,
      color: 'var(--cyan)'
    }
  ];

  const faqs = [
    { q: "How accurate is the AI Career Matching engine?", a: "Our models utilize combined metrics from personality profiles, technical assessments, and real-time industry profiles. Over 96% of audited users report matches that align with their actual strengths and interest profiles." },
    { q: "Can I upgrade or downgrade my plan at any time?", a: "Yes, our billing is monthly. You can modify your subscription or cancel it at any time directly through your profile settings page." },
    { q: "Does this project store my uploaded resumes?", a: "No, we parse the text in-memory to provide keyword recommendations. Resume data is stored in your private account profile only and is never shared with third parties." }
  ];

  return (
    <div className="fade-in" style={{ maxWidth: '1280px', margin: '0 auto', padding: '60px 20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h1 style={{ fontSize: '2.8rem', fontWeight: '800' }}>
          Flexible Plans for <span className="gradient-text">Any Career Goal</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '10px' }}>
          Unlock premium assessment databases, resume keywords, and interactive AI coaching.
        </p>
      </div>

      {/* Plans Grid */}
      <div className="grid-3" style={{ marginBottom: '80px' }}>
        {plans.map((plan, idx) => (
          <div 
            key={idx} 
            className="glass-card" 
            style={{
              padding: '40px 30px',
              borderRadius: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              background: plan.popular ? 'rgba(30, 41, 59, 0.75)' : 'rgba(30, 41, 59, 0.45)',
              borderColor: plan.popular ? 'var(--primary)' : 'var(--border-glass)',
              boxShadow: plan.popular ? '0 10px 40px -10px rgba(109, 93, 252, 0.25)' : 'none'
            }}
          >
            {plan.popular && (
              <span style={{
                position: 'absolute',
                top: '-15px',
                right: '30px',
                background: 'var(--primary)',
                color: '#fff',
                padding: '4px 12px',
                borderRadius: '100px',
                fontSize: '0.75rem',
                fontWeight: 'bold'
              }}>
                MOST POPULAR
              </span>
            )}

            <div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '10px' }}>{plan.name}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '24px', minHeight: '40px' }}>{plan.desc}</p>
              
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '30px' }}>
                <span style={{ fontSize: '3rem', fontWeight: '800' }}>{plan.price}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>/{plan.period}</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
                {plan.features.map((f, i) => (
                  <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <div style={{
                      background: 'rgba(16, 185, 129, 0.1)',
                      color: 'var(--success)',
                      borderRadius: '50%',
                      padding: '2px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Check size={14} />
                    </div>
                    <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            <button 
              className={`btn ${plan.popular ? 'btn-primary' : 'btn-secondary'}`} 
              onClick={() => onOpenAuth('signup')}
              style={{ width: '100%' }}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>

      {/* Comparison Panel */}
      <section style={{ marginBottom: '80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: '800' }}>Frequently Asked Questions</h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {faqs.map((faq, i) => (
            <div key={i} className="glass-card" style={{ padding: '24px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <HelpCircle size={22} className="text-cyan" style={{ flexShrink: 0 }} />
              <div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '8px' }}>{faq.q}</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
