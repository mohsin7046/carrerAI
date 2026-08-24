import React from 'react';
import { 
  LayoutDashboard, ClipboardList, Target, BarChart3, 
  Milestone, BookOpen, MessageSquare, FileText, 
  Video, TrendingUp, User, Globe, LogOut, Cpu, ShieldCheck
} from 'lucide-react';

export default function Sidebar({ currentPage, setCurrentPage, onLogout, profile, isAdmin }) {
  const allMenuItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'admin', label: 'Admin Dashboard', icon: ShieldCheck, adminOnly: true },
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

  // Only show admin item if user is admin
  const menuItems = allMenuItems.filter(item => !item.adminOnly || isAdmin);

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

        {/* Navigation list */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            const isAdminItem = item.id === 'admin';

            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  borderRadius: '12px',
                  border: 'none',
                  background: isActive 
                    ? 'linear-gradient(90deg, rgba(109, 93, 252, 0.2) 0%, rgba(79, 70, 229, 0.05) 100%)' 
                    : isAdminItem ? 'rgba(239, 68, 68, 0.08)' : 'transparent',
                  borderLeft: isActive ? '3px solid var(--cyan)' : isAdminItem ? '3px solid #ef4444' : '3px solid transparent',
                  color: isActive ? 'var(--cyan)' : isAdminItem ? '#f87171' : 'var(--text-secondary)',
                  fontWeight: isActive || isAdminItem ? '700' : '500',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  textAlign: 'left'
                }}
              >
                <Icon size={18} color={isActive ? 'var(--cyan)' : isAdminItem ? '#f87171' : 'var(--text-secondary)'} />
                <span>{item.label}</span>
                {isAdminItem && (
                  <span style={{ marginLeft: 'auto', fontSize: '0.65rem', background: '#ef4444', color: '#fff', padding: '2px 6px', borderRadius: '100px', fontWeight: '800' }}>
                    ADMIN
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom actions */}
      <div style={{ paddingTop: '20px', borderTop: '1px solid var(--border-color)' }}>
        <button
          onClick={() => setCurrentPage('landing')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            width: '100%',
            padding: '10px 14px',
            background: 'none',
            border: 'none',
            color: 'var(--text-secondary)',
            fontSize: '0.85rem',
            cursor: 'pointer',
            marginBottom: '6px'
          }}
        >
          <Globe size={16} /> Back to Marketing Site
        </button>

        <button
          onClick={onLogout}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            width: '100%',
            padding: '10px 14px',
            background: 'rgba(239, 68, 68, 0.08)',
            border: '1px solid rgba(239, 68, 68, 0.2)',
            borderRadius: '10px',
            color: '#f87171',
            fontSize: '0.85rem',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          <LogOut size={16} /> Sign Out
        </button>
      </div>
    </aside>
  );
}
