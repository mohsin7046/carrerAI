import React from 'react';
import { Mail, MessageSquare, Shield, Clock } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fade-in" style={{ maxWidth: '1100px', margin: '0 auto', padding: '60px 20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h1 style={{ fontSize: '2.8rem', fontWeight: '800' }}>
          Connect with <span className="gradient-text">Our Team</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '10px' }}>
          Have technical questions or inquiry regarding pricing? We respond within 24 hours.
        </p>
      </div>

      <div className="grid-2">
        {/* Contact info details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="glass-card" style={{ display: 'flex', gap: '16px', alignItems: 'center', background: 'rgba(30,41,59,0.3)' }}>
            <div style={{ background: 'rgba(6, 182, 212, 0.1)', color: 'var(--cyan)', padding: '12px', borderRadius: '12px' }}>
              <Mail size={22} />
            </div>
            <div>
              <h4 style={{ fontWeight: '700', fontSize: '1.05rem' }}>Support Email</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '2px' }}>support@careerdna.ai</p>
            </div>
          </div>

          <div className="glass-card" style={{ display: 'flex', gap: '16px', alignItems: 'center', background: 'rgba(30,41,59,0.3)' }}>
            <div style={{ background: 'rgba(109, 93, 252, 0.1)', color: 'var(--primary)', padding: '12px', borderRadius: '12px' }}>
              <MessageSquare size={22} />
            </div>
            <div>
              <h4 style={{ fontWeight: '700', fontSize: '1.05rem' }}>Live AI Assistant</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '2px' }}>Available 24/7 inside the user dashboard</p>
            </div>
          </div>

          <div className="glass-card" style={{ display: 'flex', gap: '16px', alignItems: 'center', background: 'rgba(30,41,59,0.3)' }}>
            <div style={{ background: 'rgba(16,185,129,0.1)', color: 'var(--success)', padding: '12px', borderRadius: '12px' }}>
              <Clock size={22} />
            </div>
            <div>
              <h4 style={{ fontWeight: '700', fontSize: '1.05rem' }}>Operation Hours</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '2px' }}>Monday - Friday, 9:00 AM - 6:00 PM EST</p>
            </div>
          </div>
        </div>

        {/* Messaging Form */}
        <div className="glass-card">
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <div style={{
                background: 'rgba(16, 185, 129, 0.1)',
                color: 'var(--success)',
                padding: '16px',
                borderRadius: '50%',
                width: 'fit-content',
                margin: '0 auto 20px auto'
              }}>
                <Shield size={32} />
              </div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '8px' }}>Message Received!</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                Thank you. One of our counselors will review your inquiry and follow up shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px', color: 'var(--text-secondary)' }}>Full Name</label>
                <input required type="text" className="form-input" placeholder="e.g. Sarah Jenkins" />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px', color: 'var(--text-secondary)' }}>Email Address</label>
                <input required type="email" className="form-input" placeholder="e.g. sarah@example.com" />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px', color: 'var(--text-secondary)' }}>Inquiry Message</label>
                <textarea required rows={4} className="form-input" placeholder="Explain your inquiry here..." style={{ resize: 'none' }}></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
