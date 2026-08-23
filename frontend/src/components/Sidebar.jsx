import React from 'react';
import { 
  LayoutDashboard, ClipboardList, Target, BarChart3, 
  Milestone, BookOpen, MessageSquare, FileText, 
  Video, TrendingUp, User, Globe, LogOut, Cpu
} from 'lucide-react';

export default function Sidebar({ currentPage, setCurrentPage, onLogout, profile }) {
  const menuItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'assessment', label: 'AI Assessment', icon: ClipboardList },
    { id: 'matches', label: 'Match Results', icon: Target },
    { id: 'skill-gap', label: 'Skill Gap Analysis', icon: BarChart3 },
    { id: 'roadmap', label: 'Career Roadmap', icon: Milestone },
    { id: 'learning-recs', label: 'Learning Engine', icon: BookOpen },
    { id: 'ai-coach', label: 'AI Career Coach', icon: MessageSquare },
    { id: 'resume-analyzer', label: 'Resume Analyzer', icon: FileText },
    { id: 'interview-prep', label: 'Interview Intelligence', icon: Video },
    { id: 'future-trends', label: 'Future Job Trends', icon: TrendingUp },
    { id: 'profile-settings', label: 'Profile & Settings', icon: User },
  ];

  return (
    <aside className="glass-card" style={{
      width: '280px',
      minHeight: '100vh',
      borderRadius: '0px 24px 24px 0px',
      borderLeft: 'none',
      padding: '30px 20px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      height: '100vh',
      zIndex: 90
    }}>
      {/* Brand header */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '35px' }}>
          <div style={{
            background: 'linear-gradient(135deg, var(--indigo) 0%, var(--primary) 100%)',
            padding: '6px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 10px var(--primary-glow)'
          }}>
            <Cpu size={20} className="text-white" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: '800', letterSpacing: '-0.5px' }}>
              Career<span style={{ color: 'var(--cyan)' }}>DNA</span>
            </h2>
            <span style={{
              fontSize: '0.6rem',
              display: 'block',
              letterSpacing: '1.5px',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              fontWeight: '700',
              marginTop: '-2px'
            }}>
              AI Engine Dashboard
            </span>
          </div>
        </div>

        {/* User Card inside Sidebar */}
        {profile && (
          <div className="glass-card" style={{ 
            padding: '12px', 
            borderRadius: '12px', 
            marginBottom: '25px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            background: 'rgba(255,255,255,0.03)'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--cyan) 0%, var(--purple-light) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '0.9rem',
              color: '#0F172A'
            }}>
              {profile.full_name ? profile.full_name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div style={{ overflow: 'hidden' }}>
              <p style={{ fontSize: '0.85rem', fontWeight: '600', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                {profile.full_name || 'AI Aspirant'}
              </p>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                {profile.mbti_personality ? `MBTI: ${profile.mbti_personality}` : 'Assessment: Pending'}
              </span>
            </div>
          </div>
        )}

        {/* Menu Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  width: '100%',
                  padding: '12px 16px',
                  background: active ? 'linear-gradient(90deg, rgba(109, 93, 252, 0.15) 0%, transparent 100%)' : 'transparent',
                  border: 'none',
                  borderLeft: active ? '3px solid var(--primary)' : '3px solid transparent',
                  borderRadius: '0 8px 8px 0',
                  color: active ? '#fff' : 'var(--text-secondary)',
                  fontFamily: 'var(--font-family)',
                  fontWeight: active ? '600' : '400',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'var(--transition-smooth)'
                }}
              >
                <Icon size={18} style={{ color: active ? 'var(--cyan)' : 'var(--text-muted)' }} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer controls */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '1px solid var(--border-glass)', paddingTop: '15px' }}>
        <button
          onClick={() => setCurrentPage('landing')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '10px 16px',
            background: 'transparent',
            border: 'none',
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-family)',
            fontSize: '0.85rem',
            cursor: 'pointer',
            textAlign: 'left'
          }}
        >
          <Globe size={16} />
          <span>Exit Dashboard</span>
        </button>
        <button
          onClick={onLogout}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '10px 16px',
            background: 'transparent',
            border: 'none',
            color: 'var(--danger)',
            fontFamily: 'var(--font-family)',
            fontSize: '0.85rem',
            cursor: 'pointer',
            textAlign: 'left'
          }}
        >
          <LogOut size={16} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
