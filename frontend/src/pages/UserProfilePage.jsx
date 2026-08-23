import React from 'react';
import { User, Phone, ShieldAlert, Mail, Bell, Shield, Key, Sparkles, LogOut } from 'lucide-react';

export default function UserProfilePage({ profile, onUpdateProfile }) {
  const [fullName, setFullName] = React.useState(profile?.full_name || '');
  const [phone, setPhone] = React.useState(profile?.phone || '');
  const [avatar, setAvatar] = React.useState(profile?.avatar || 'avatar_default');
  const [bio, setBio] = React.useState('');
  const [careerGoals, setCareerGoals] = React.useState('');

  const [saved, setSaved] = React.useState(false);
  const [activeSubTab, setActiveSubTab] = React.useState('profile'); // profile, security, notifications

  const handleSave = (e) => {
    e.preventDefault();
    onUpdateProfile({
      full_name: fullName,
      phone,
      avatar
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const avatars = ['avatar_default', 'avatar_dev', 'avatar_ai', 'avatar_ux', 'avatar_manager'];

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>
          Account & <span className="gradient-text">Profile Settings</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>
          Manage your personal information, security credentials, and platform notifications.
        </p>
      </div>

      {/* Tabs list */}
      <div style={{ display: 'flex', gap: '12px', borderBottom: '1px solid var(--border-glass)', paddingBottom: '4px' }}>
        <button 
          onClick={() => setActiveSubTab('profile')}
          style={{
            background: 'none', border: 'none', padding: '10px 16px', fontSize: '0.9rem', cursor: 'pointer',
            fontWeight: activeSubTab === 'profile' ? 'bold' : 'normal',
            color: activeSubTab === 'profile' ? 'var(--cyan)' : 'var(--text-muted)',
            borderBottom: activeSubTab === 'profile' ? '2px solid var(--cyan)' : '2px solid transparent'
          }}
        >
          User Profile
        </button>
        <button 
          onClick={() => setActiveSubTab('security')}
          style={{
            background: 'none', border: 'none', padding: '10px 16px', fontSize: '0.9rem', cursor: 'pointer',
            fontWeight: activeSubTab === 'security' ? 'bold' : 'normal',
            color: activeSubTab === 'security' ? 'var(--cyan)' : 'var(--text-muted)',
            borderBottom: activeSubTab === 'security' ? '2px solid var(--cyan)' : '2px solid transparent'
          }}
        >
          Security & Password
        </button>
        <button 
          onClick={() => setActiveSubTab('notifications')}
          style={{
            background: 'none', border: 'none', padding: '10px 16px', fontSize: '0.9rem', cursor: 'pointer',
            fontWeight: activeSubTab === 'notifications' ? 'bold' : 'normal',
            color: activeSubTab === 'notifications' ? 'var(--cyan)' : 'var(--text-muted)',
            borderBottom: activeSubTab === 'notifications' ? '2px solid var(--cyan)' : '2px solid transparent'
          }}
        >
          Notification Preferences
        </button>
      </div>

      <div className="grid-3" style={{ alignItems: 'start' }}>
        {/* Left Side: Main Tab Form (Span 2) */}
        <div style={{ gridColumn: 'span 2' }} className="col-span-2">
          
          {activeSubTab === 'profile' && (
            <div className="glass-card">
              <h3 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <User size={18} className="text-cyan" /> Edit User Profile
              </h3>

              {saved && (
                <div style={{
                  padding: '12px 16px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid var(--success)',
                  borderRadius: '10px', color: 'var(--success)', fontSize: '0.85rem', marginBottom: '20px'
                }}>
                  Profile details updated successfully!
                </div>
              )}

              <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }} className="grid-2">
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px' }}>Full Name</label>
                    <input 
                      required 
                      type="text" 
                      className="form-input" 
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Sarah Jenkins"
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px' }}>Phone Number</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +1 (555) 019-2834"
                    />
                  </div>
                </div>

                {/* Avatar Selection */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '10px' }}>Choose Profile Avatar Theme</label>
                  <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    {avatars.map(av => (
                      <button
                        key={av}
                        type="button"
                        onClick={() => setAvatar(av)}
                        style={{
                          width: '50px', height: '50px', borderRadius: '50%',
                          background: av === 'avatar_dev' ? '#4F46E5' : av === 'avatar_ai' ? '#06B6D4' : av === 'avatar_ux' ? '#8B5CF6' : av === 'avatar_manager' ? '#F59E0B' : '#6D5DFC',
                          border: avatar === av ? '3px solid #fff' : '2px solid transparent',
                          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#fff', fontSize: '0.75rem'
                        }}
                      >
                        {av.split('_')[1].toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px' }}>Profile Bio</label>
                  <textarea 
                    rows={3} 
                    className="form-input" 
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Describe your current profession and background..."
                    style={{ resize: 'none' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px' }}>Immediate Career Goals</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    value={careerGoals}
                    onChange={(e) => setCareerGoals(e.target.value)}
                    placeholder="e.g. Land a job as a Data Scientist at a major sports analytics startup."
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: 'fit-content', minWidth: '150px' }}>
                  Save Profile
                </button>
              </form>
            </div>
          )}

          {activeSubTab === 'security' && (
            <div className="glass-card">
              <h3 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Key size={18} className="text-cyan" /> Reset Password
              </h3>
              <form onSubmit={(e) => { e.preventDefault(); alert("Password reset requested (Simulated)."); }} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px' }}>Current Password</label>
                  <input required type="password" className="form-input" placeholder="********" />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px' }}>New Password</label>
                  <input required type="password" className="form-input" placeholder="********" />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px' }}>Confirm New Password</label>
                  <input required type="password" className="form-input" placeholder="********" />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: 'fit-content' }}>
                  Update Password
                </button>
              </form>
            </div>
          )}

          {activeSubTab === 'notifications' && (
            <div className="glass-card">
              <h3 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Bell size={18} className="text-cyan" /> Notifications Settings
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {[
                  { name: 'Email Assessment Reports', desc: 'Receive detailed career matching insight documents via email.' },
                  { name: 'AI Coach Messages Notifications', desc: 'Get alerts when the career engine calculates new roadmap tips.' },
                  { name: 'Industry Recruitment Alerts', desc: 'Allow matched recruiters to send interview invitations to your inbox.' }
                ].map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '16px', borderBottom: '1px solid var(--border-glass)' }}>
                    <div>
                      <h4 style={{ fontSize: '0.9rem', fontWeight: '700' }}>{item.name}</h4>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>{item.desc}</p>
                    </div>
                    {/* Mock checkbox switch */}
                    <input type="checkbox" defaultChecked style={{ width: '20px', height: '20px', accentColor: 'var(--primary)' }} />
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Right Side: Account subscription level */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="glass-card" style={{
            background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)',
            padding: '30px'
          }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Subscription Level</span>
            <h3 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--cyan)', marginTop: '8px', marginBottom: '4px' }}>Pro Account</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Next renewal: Sept 17, 2026 ($19.00)</p>
            
            <div style={{ marginTop: '24px', borderTop: '1px solid var(--border-glass)', paddingTop: '15px' }}>
              <span style={{ fontSize: '0.72rem', display: 'block', color: 'var(--text-muted)', marginBottom: '8px' }}>MEMBERSHIP BENEFITS</span>
              <ul style={{ paddingLeft: '16px', fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '6px', listStyleType: 'circle' }}>
                <li>Unlimited Career Roadmaps</li>
                <li>AI Coach access</li>
                <li>Full Mock Interview feedback</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
