import React from 'react';
import { Compass, Menu, X, Cpu } from 'lucide-react';

export default function Navbar({ currentPage, setCurrentPage, isLoggedIn, onLogout, onOpenAuth }) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navLinks = [
    { id: 'landing', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'how-it-works', label: 'How It Works' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'success-stories', label: 'Success Stories' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav className="glass-card" style={{
      margin: '20px auto',
      maxWidth: '1280px',
      padding: '16px 32px',
      borderRadius: '24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: '20px',
      zIndex: 100,
    }}>
      {/* Logo */}
      <div 
        onClick={() => setCurrentPage('landing')} 
        style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
      >
        <div style={{
          background: 'linear-gradient(135deg, var(--indigo) 0%, var(--primary) 100%)',
          padding: '8px',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 15px var(--primary-glow)'
        }}>
          <Cpu size={24} className="text-white" />
        </div>
        <div>
          <span style={{ fontSize: '1.4rem', fontWeight: '800', letterSpacing: '-0.5px' }}>
            Career<span style={{ color: 'var(--cyan)' }}>DNA</span>
          </span>
          <span style={{
            fontSize: '0.65rem',
            display: 'block',
            letterSpacing: '2px',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            fontWeight: '700',
            marginTop: '-4px'
          }}>
            AI GUIDANCE
          </span>
        </div>
      </div>

      {/* Desktop Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }} className="desktop-only">
        {navLinks.map((link) => (
          <span
            key={link.id}
            onClick={() => setCurrentPage(link.id)}
            style={{
              color: currentPage === link.id ? 'var(--cyan)' : 'var(--text-secondary)',
              cursor: 'pointer',
              fontWeight: '500',
              fontSize: '0.95rem',
              transition: 'var(--transition-smooth)',
            }}
            hover-style={{ color: '#fff' }}
          >
            {link.label}
          </span>
        ))}
      </div>

      {/* CTA Buttons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }} className="desktop-only">
        {isLoggedIn ? (
          <>
            <button className="btn btn-secondary" onClick={() => setCurrentPage('dashboard')}>
              Go to Dashboard
            </button>
            <button className="btn btn-primary" onClick={onLogout} style={{ padding: '10px 20px' }}>
              Sign Out
            </button>
          </>
        ) : (
          <>
            <button 
              className="btn btn-secondary" 
              onClick={() => onOpenAuth('login')}
              style={{ background: 'transparent', border: 'none' }}
            >
              Sign In
            </button>
            <button className="btn btn-primary" onClick={() => onOpenAuth('signup')}>
              Get Started Free
            </button>
          </>
        )}
      </div>

      {/* Mobile Menu Icon */}
      <div 
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
        style={{ cursor: 'pointer', display: 'none' }} 
        className="mobile-menu-btn"
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </div>

      {/* CSS adjustments inline for media queries dynamically */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-only { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
