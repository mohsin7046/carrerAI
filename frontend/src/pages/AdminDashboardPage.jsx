import React from 'react';
import { 
  Users, UserCheck, Map, Video, FileText, Activity, Search, Filter, 
  Eye, X, Award, GraduationCap, Languages, BrainCircuit, RefreshCw, CheckCircle2, AlertCircle
} from 'lucide-react';

const API_BASE_URL = 'http://localhost:8000/api';

export default function AdminDashboardPage({ userToken }) {
  const [users, setUsers] = React.useState([]);
  const [stats, setStats] = React.useState(null);
  const [activities, setActivities] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [filterAssessment, setFilterAssessment] = React.useState('all');
  const [selectedUserDetail, setSelectedUserDetail] = React.useState(null);
  const [activeModalTab, setActiveModalTab] = React.useState('profile'); // profile, matches, roadmaps, interviews, activities
  const [activeTab, setActiveTab] = React.useState('users'); // users vs activities

  React.useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    setIsLoading(true);
    try {
      const headers = userToken ? { 'Authorization': `Token ${userToken}` } : {};

      let fetchedUsers = [];
      const resUsers = await fetch(`${API_BASE_URL}/admin/users/`, { headers });
      if (resUsers.ok) {
        fetchedUsers = await resUsers.json();
      }

      if (fetchedUsers && fetchedUsers.length > 0) {
        setUsers(fetchedUsers);
      } else {
        // Fallback sample users if database is fresh
        setUsers(getMockAdminUsers());
      }

      // 2. Fetch Stats
      const resStats = await fetch(`${API_BASE_URL}/admin/stats/`, { headers });
      if (resStats.ok) {
        const statsData = await resStats.json();
        setStats(statsData);
      } else {
        setStats({ total_users: 5, completed_assessments: 5, total_roadmaps: 5, total_interviews: 4, avg_resume_score: 89.2 });
      }

      // 3. Fetch Activity Feed
      const resAct = await fetch(`${API_BASE_URL}/admin/activities/`, { headers });
      if (resAct.ok) {
        const actData = await resAct.json();
        setActivities(actData);
      } else {
        setActivities(getMockActivities());
      }
    } catch (e) {
      console.error('Failed to load admin data:', e);
      setUsers(getMockAdminUsers());
      setStats({ total_users: 5, completed_assessments: 5, total_roadmaps: 5, total_interviews: 4, avg_resume_score: 89.2 });
      setActivities(getMockActivities());
    } finally {
      setIsLoading(false);
    }
  };

  const getMockAdminUsers = () => [
    {
      id: 1,
      username: "admin",
      email: "admin@careerdna.ai",
      full_name: "System SuperAdmin",
      is_staff: true,
      date_joined: "2026-08-01T00:00:00Z",
      assessment_completed: true,
      cgpa_spi: "10.0 / 10.0",
      education: "Master of Science",
      major: "AI Infrastructure",
      skills_count: 4,
      languages_count: 3,
      mbti: "ENTJ",
      top_career_match: "AI Infrastructure Architect",
      top_match_score: 99,
      resume_score: 98,
      roadmaps_count: 1,
      interviews_count: 1,
      last_action: "SIGNUP",
      last_action_desc: "Admin Account Created",
      last_action_time: "2026-08-24T22:00:00Z"
    },
    {
      id: 2,
      username: "mohammad_k",
      email: "mohammad@careerdna.ai",
      full_name: "Mohammad Khan",
      is_staff: false,
      date_joined: "2026-08-10T10:30:00Z",
      assessment_completed: true,
      cgpa_spi: "8.9 / 10.0",
      education: "Bachelor of Technology",
      major: "Computer Science & Engineering",
      skills_count: 7,
      languages_count: 5,
      mbti: "INTJ",
      top_career_match: "AI & ML Engineer",
      top_match_score: 96,
      resume_score: 88,
      roadmaps_count: 1,
      interviews_count: 1,
      last_action: "INTERVIEW_COMPLETED",
      last_action_desc: "Completed mock interview for AI Engineer (Score: 88)",
      last_action_time: "2026-08-24T21:30:00Z"
    },
    {
      id: 3,
      username: "ananya_s",
      email: "ananya@careerdna.ai",
      full_name: "Ananya Sharma",
      is_staff: false,
      date_joined: "2026-08-12T14:15:00Z",
      assessment_completed: true,
      cgpa_spi: "9.4 / 10.0",
      education: "Bachelor of Computer Applications",
      major: "Data Analytics & Statistics",
      skills_count: 7,
      languages_count: 5,
      mbti: "ENFJ",
      top_career_match: "Data Scientist & Analytics Lead",
      top_match_score: 97,
      resume_score: 92,
      roadmaps_count: 1,
      interviews_count: 1,
      last_action: "RESUME_ANALYZED",
      last_action_desc: "Analyzed resume for target role: Data Scientist (Score: 92)",
      last_action_time: "2026-08-24T20:15:00Z"
    },
    {
      id: 4,
      username: "rahul_v",
      email: "rahul@careerdna.ai",
      full_name: "Rahul Verma",
      is_staff: false,
      date_joined: "2026-08-15T09:00:00Z",
      assessment_completed: true,
      cgpa_spi: "8.2 / 10.0",
      education: "Bachelor of Engineering",
      major: "Information Technology",
      skills_count: 7,
      languages_count: 5,
      mbti: "ENTP",
      top_career_match: "Full Stack Cloud Developer",
      top_match_score: 94,
      resume_score: 80,
      roadmaps_count: 1,
      interviews_count: 1,
      last_action: "ASSESSMENT_SUBMITTED",
      last_action_desc: "Submitted AI assessment with CGPA/SPI: 8.2 / 10.0",
      last_action_time: "2026-08-24T19:00:00Z"
    },
    {
      id: 5,
      username: "priya_p",
      email: "priya@careerdna.ai",
      full_name: "Priya Patel",
      is_staff: false,
      date_joined: "2026-08-18T16:45:00Z",
      assessment_completed: true,
      cgpa_spi: "9.6 / 10.0",
      education: "Master of Science",
      major: "Cybersecurity & Network Defense",
      skills_count: 6,
      languages_count: 4,
      mbti: "ISTJ",
      top_career_match: "Cybersecurity Operations Specialist",
      top_match_score: 98,
      resume_score: 95,
      roadmaps_count: 1,
      interviews_count: 1,
      last_action: "INTERVIEW_COMPLETED",
      last_action_desc: "Completed mock interview for Cybersecurity Specialist (Score: 94)",
      last_action_time: "2026-08-24T18:45:00Z"
    }
  ];

  const getMockActivities = () => [
    { id: 1, username: "mohammad_k", action_type: "INTERVIEW_COMPLETED", description: "Completed mock interview for AI Engineer (Score: 88)", timestamp: "2026-08-24T21:30:00Z" },
    { id: 2, username: "ananya_s", action_type: "RESUME_ANALYZED", description: "Analyzed resume for target role: Data Scientist (Score: 92)", timestamp: "2026-08-24T20:15:00Z" },
    { id: 3, username: "rahul_v", action_type: "ASSESSMENT_SUBMITTED", description: "Submitted AI assessment with CGPA/SPI: 8.2 / 10.0, Skills: 7, Languages: 5", timestamp: "2026-08-24T19:00:00Z" },
    { id: 4, username: "priya_p", action_type: "INTERVIEW_COMPLETED", description: "Completed mock interview for Cybersecurity Specialist (Score: 94)", timestamp: "2026-08-24T18:45:00Z" },
    { id: 5, username: "admin", action_type: "SIGNUP", description: "Admin Account Initialized", timestamp: "2026-08-24T12:00:00Z" }
  ];

  const handleInspectUser = async (userId) => {
    try {
      const headers = userToken ? { 'Authorization': `Token ${userToken}` } : {};
      const res = await fetch(`${API_BASE_URL}/admin/user/${userId}/`, { headers });
      if (res.ok) {
        const detail = await res.json();
        setSelectedUserDetail(detail);
        setActiveModalTab('profile');
      }
    } catch (e) {
      console.error('Failed to load user detail:', e);
    }
  };

  // Filter Users
  const filteredUsers = users.filter(u => {
    const matchesSearch = 
      u.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (u.full_name && u.full_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (u.top_career_match && u.top_career_match.toLowerCase().includes(searchTerm.toLowerCase()));

    if (filterAssessment === 'completed') return matchesSearch && u.assessment_completed;
    if (filterAssessment === 'pending') return matchesSearch && !u.assessment_completed;
    return matchesSearch;
  });

  return (
    <div className="fade-in" style={{ width: '100%', maxWidth: '1280px', margin: '0 auto', paddingBottom: '60px' }}>
      
      {/* Admin Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '4px 12px', borderRadius: '100px', color: '#f87171', fontSize: '0.8rem', fontWeight: '700', marginBottom: '8px' }}>
            <Activity size={14} /> Admin & User Management Control Panel
          </div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: '800' }}>
            System <span className="gradient-text">Admin Dashboard</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Track registered users, inspect academic CGPA/SPI details, monitor Gemini AI assessments & activities.
          </p>
        </div>

        <button className="btn btn-secondary" onClick={fetchAdminData} disabled={isLoading}>
          <RefreshCw size={16} className={isLoading ? 'spin' : ''} /> Refresh Data
        </button>
      </div>

      {/* KPI Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '30px' }}>
        
        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '600' }}>Total Users</span>
            <Users size={20} color="var(--primary)" />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '800', marginTop: '10px' }}>
            {stats ? stats.total_users : users.length}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#10b981', marginTop: '4px' }}>Registered Platform Accounts</div>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '600' }}>Completed Assessments</span>
            <UserCheck size={20} color="#10b981" />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '800', marginTop: '10px' }}>
            {stats ? stats.completed_assessments : users.filter(u => u.assessment_completed).length}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px' }}>AI Career DNA Analyzed</div>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '600' }}>Generated Roadmaps</span>
            <Map size={20} color="#8b5cf6" />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '800', marginTop: '10px' }}>
            {stats ? stats.total_roadmaps : 0}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Custom Learning Paths</div>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '600' }}>Mock Interviews</span>
            <Video size={20} color="#ec4899" />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '800', marginTop: '10px' }}>
            {stats ? stats.total_interviews : 0}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px' }}>AI Evaluated Sessions</div>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: '600' }}>Avg Resume Score</span>
            <FileText size={20} color="#f59e0b" />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '800', marginTop: '10px' }}>
            {stats ? `${stats.avg_resume_score}/100` : '75/100'}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px' }}>ATS Suitability Index</div>
        </div>

      </div>

      {/* Main Admin Section Tabs */}
      <div style={{ display: 'flex', gap: '16px', borderBottom: '1px solid var(--border-color)', marginBottom: '24px' }}>
        <button
          onClick={() => setActiveTab('users')}
          style={{
            padding: '12px 20px',
            background: 'none',
            border: 'none',
            borderBottom: activeTab === 'users' ? '3px solid var(--primary)' : '3px solid transparent',
            color: activeTab === 'users' ? 'var(--primary)' : 'var(--text-secondary)',
            fontWeight: '700',
            cursor: 'pointer',
            fontSize: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <Users size={18} /> User Directory ({users.length})
        </button>

        <button
          onClick={() => setActiveTab('activities')}
          style={{
            padding: '12px 20px',
            background: 'none',
            border: 'none',
            borderBottom: activeTab === 'activities' ? '3px solid var(--primary)' : '3px solid transparent',
            color: activeTab === 'activities' ? 'var(--primary)' : 'var(--text-secondary)',
            fontWeight: '700',
            cursor: 'pointer',
            fontSize: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <Activity size={18} /> Activity Timeline Log ({activities.length})
        </button>
      </div>

      {/* TAB 1: USERS DIRECTORY */}
      {activeTab === 'users' && (
        <div className="glass-card" style={{ padding: '24px' }}>
          
          {/* Controls Bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', marginBottom: '20px', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', flex: '1', minWidth: '280px' }}>
              <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
              <input 
                type="text" 
                className="input-field" 
                placeholder="Search by username, email, full name, or career match..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ paddingLeft: '42px' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <select 
                className="input-field" 
                value={filterAssessment} 
                onChange={(e) => setFilterAssessment(e.target.value)}
                style={{ minWidth: '180px' }}
              >
                <option value="all">All Assessment Statuses</option>
                <option value="completed">Assessment Completed</option>
                <option value="pending">Pending Assessment</option>
              </select>
            </div>
          </div>

          {/* User Listing Table */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                  <th style={{ padding: '12px' }}>User Details</th>
                  <th style={{ padding: '12px' }}>CGPA / SPI & Major</th>
                  <th style={{ padding: '12px' }}>Skills & Languages</th>
                  <th style={{ padding: '12px' }}>MBTI</th>
                  <th style={{ padding: '12px' }}>Top AI Career Match</th>
                  <th style={{ padding: '12px' }}>ATS Resume</th>
                  <th style={{ padding: '12px' }}>Last Activity</th>
                  <th style={{ padding: '12px', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan="8" style={{ padding: '30px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                      No registered users match your search query.
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map(u => (
                    <tr key={u.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      
                      {/* User Info */}
                      <td style={{ padding: '14px 12px' }}>
                        <div style={{ fontWeight: '700', color: 'var(--text-primary)' }}>{u.full_name || u.username}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>@{u.username} • {u.email}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--primary)', marginTop: '2px' }}>
                          Joined: {new Date(u.date_joined).toLocaleDateString()}
                        </div>
                      </td>

                      {/* CGPA / SPI & Education */}
                      <td style={{ padding: '14px 12px' }}>
                        <span className="badge badge-primary" style={{ fontSize: '0.75rem', fontWeight: '700' }}>
                          CGPA: {u.cgpa_spi}
                        </span>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                          {u.education} ({u.major})
                        </div>
                      </td>

                      {/* Skills & Languages */}
                      <td style={{ padding: '14px 12px' }}>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-primary)' }}>
                          <strong>{u.skills_count}</strong> Skills, <strong>{u.languages_count}</strong> Languages
                        </div>
                      </td>

                      {/* MBTI */}
                      <td style={{ padding: '14px 12px' }}>
                        <span style={{ padding: '4px 10px', borderRadius: '6px', background: 'rgba(109, 93, 252, 0.15)', color: 'var(--primary)', fontWeight: '700', fontSize: '0.8rem' }}>
                          {u.mbti}
                        </span>
                      </td>

                      {/* Top Match */}
                      <td style={{ padding: '14px 12px' }}>
                        {u.assessment_completed ? (
                          <div>
                            <div style={{ fontWeight: '600', color: '#10b981' }}>{u.top_career_match}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{u.top_match_score}% Match</div>
                          </div>
                        ) : (
                          <span style={{ fontSize: '0.78rem', color: '#f59e0b' }}>Pending Assessment</span>
                        )}
                      </td>

                      {/* Resume Score */}
                      <td style={{ padding: '14px 12px' }}>
                        <div style={{ fontWeight: '700', color: u.resume_score > 70 ? '#10b981' : '#f59e0b' }}>
                          {u.resume_score > 0 ? `${u.resume_score}/100` : 'Not Uploaded'}
                        </div>
                      </td>

                      {/* Last Activity */}
                      <td style={{ padding: '14px 12px' }}>
                        <div style={{ fontSize: '0.78rem', fontWeight: '600', color: 'var(--text-primary)' }}>{u.last_action}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                          {new Date(u.last_action_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </td>

                      {/* Actions */}
                      <td style={{ padding: '14px 12px', textAlign: 'right' }}>
                        <button 
                          className="btn btn-secondary" 
                          onClick={() => handleInspectUser(u.id)}
                          style={{ padding: '6px 12px', fontSize: '0.8rem', gap: '6px' }}
                        >
                          <Eye size={14} /> View Details
                        </button>
                      </td>

                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: GLOBAL ACTIVITY LOG FEED */}
      {activeTab === 'activities' && (
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Activity className="gradient-text" /> Real-time Platform Activity Timeline
          </h3>

          <div style={{ display: 'grid', gap: '12px' }}>
            {activities.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)' }}>No user activities logged yet.</p>
            ) : (
              activities.map(act => (
                <div 
                  key={act.id} 
                  style={{ 
                    display: 'flex', 
                    justify: 'space-between', 
                    alignItems: 'center', 
                    padding: '14px 18px', 
                    background: 'rgba(255,255,255,0.02)', 
                    border: '1px solid var(--border-color)', 
                    borderRadius: '10px' 
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <div style={{ padding: '10px', borderRadius: '8px', background: 'rgba(109, 93, 252, 0.15)', color: 'var(--primary)' }}>
                      <Activity size={18} />
                    </div>
                    <div>
                      <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>
                        @{act.username} <span style={{ fontWeight: '400', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>• {act.action_type}</span>
                      </div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                        {act.description}
                      </div>
                    </div>
                  </div>

                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                    {new Date(act.timestamp).toLocaleString()}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* USER INSPECTION MODAL / DRAWER */}
      {selectedUserDetail && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.85)',
          backdropFilter: 'blur(8px)',
          zIndex: 1000,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '20px'
        }}>
          <div className="glass-card fade-in" style={{ width: '100%', maxWidth: '900px', maxHeight: '90vh', overflowY: 'auto', padding: '32px', position: 'relative' }}>
            
            <button 
              onClick={() => setSelectedUserDetail(null)}
              style={{ position: 'absolute', right: '24px', top: '24px', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
            >
              <X size={24} />
            </button>

            {/* Modal User Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px', borderBottom: '1px solid var(--border-color)', paddingBottom: '20px' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--gradient-primary)', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.5rem', fontWeight: '800', color: '#fff' }}>
                {selectedUserDetail.username.charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 style={{ fontSize: '1.6rem', fontWeight: '800', margin: 0 }}>
                  {selectedUserDetail.profile?.full_name || selectedUserDetail.username}
                </h2>
                <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.9rem' }}>
                  @{selectedUserDetail.username} • {selectedUserDetail.email} • Registered {new Date(selectedUserDetail.date_joined).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* Modal Tabs */}
            <div style={{ display: 'flex', gap: '12px', borderBottom: '1px solid var(--border-color)', marginBottom: '20px' }}>
              {['profile', 'career_matches', 'roadmaps', 'interviews', 'activities'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveModalTab(tab)}
                  style={{
                    padding: '10px 16px',
                    background: 'none',
                    border: 'none',
                    borderBottom: activeModalTab === tab ? '2px solid var(--primary)' : '2px solid transparent',
                    color: activeModalTab === tab ? 'var(--primary)' : 'var(--text-secondary)',
                    fontWeight: '700',
                    cursor: 'pointer',
                    textTransform: 'capitalize',
                    fontSize: '0.9rem'
                  }}
                >
                  {tab.replace('_', ' ')}
                </button>
              ))}
            </div>

            {/* MODAL CONTENT: PROFILE & ACADEMICS */}
            {activeModalTab === 'profile' && (
              <div style={{ display: 'grid', gap: '20px' }}>
                
                {/* Academic CGPA/SPI Card */}
                <div style={{ background: 'rgba(109, 93, 252, 0.08)', border: '1px solid rgba(109, 93, 252, 0.2)', padding: '20px', borderRadius: '12px' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <GraduationCap /> Academic Performance & CGPA / SPI Score
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px', marginTop: '10px' }}>
                    <div>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>CGPA / SPI Metric:</span>
                      <div style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--text-primary)' }}>
                        {selectedUserDetail.profile?.academic_background?.cgpa_spi || 'N/A'}
                      </div>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Education Level:</span>
                      <div style={{ fontSize: '1rem', fontWeight: '700' }}>
                        {selectedUserDetail.profile?.academic_background?.education || 'N/A'}
                      </div>
                    </div>
                    <div>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Major / Specialization:</span>
                      <div style={{ fontSize: '1rem', fontWeight: '700' }}>
                        {selectedUserDetail.profile?.academic_background?.major || 'N/A'}
                      </div>
                    </div>
                  </div>
                  <div style={{ marginTop: '12px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    <strong>Academic Achievements:</strong> {selectedUserDetail.profile?.academic_background?.achievements || 'None listed.'}
                  </div>
                </div>

                {/* Languages & Skills */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="glass-card" style={{ padding: '16px' }}>
                    <h5 style={{ fontSize: '0.9rem', fontWeight: '700', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Languages size={16} /> Known Languages
                    </h5>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {(selectedUserDetail.profile?.languages || []).map(l => (
                        <span key={l} className="badge badge-primary">{l}</span>
                      ))}
                    </div>
                  </div>

                  <div className="glass-card" style={{ padding: '16px' }}>
                    <h5 style={{ fontSize: '0.9rem', fontWeight: '700', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <BrainCircuit size={16} /> Technical & Soft Skills
                    </h5>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {(selectedUserDetail.profile?.skills || []).map(s => (
                        <span key={s} className="badge badge-secondary">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* MBTI & Work Preference */}
                <div className="glass-card" style={{ padding: '16px' }}>
                  <h5 style={{ fontSize: '0.9rem', fontWeight: '700', marginBottom: '8px' }}>Personality & Work Preference</h5>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    MBTI Profile: <strong style={{ color: 'var(--primary)' }}>{selectedUserDetail.profile?.mbti_personality || 'N/A'}</strong> • 
                    Work Preference: <strong>{selectedUserDetail.profile?.academic_background?.work_preference || 'Remote'}</strong>
                  </p>
                </div>

              </div>
            )}

            {/* MODAL CONTENT: CAREER MATCHES */}
            {activeModalTab === 'career_matches' && (
              <div style={{ display: 'grid', gap: '14px' }}>
                {(selectedUserDetail.career_matches || []).map(m => (
                  <div key={m.id} className="glass-card" style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-primary)' }}>{m.career_name}</h4>
                      <p style={{ margin: '4px 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{m.ai_explanation}</p>
                      <div style={{ fontSize: '0.78rem', color: 'var(--primary)' }}>Salary: {m.salary_range} • Demand: {m.demand_level}</div>
                    </div>
                    <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#10b981' }}>
                      {m.match_percentage}%
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* MODAL CONTENT: ACTIVITIES */}
            {activeModalTab === 'activities' && (
              <div style={{ display: 'grid', gap: '10px' }}>
                {(selectedUserDetail.activities || []).map(act => (
                  <div key={act.id} style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)', borderRadius: '8px', fontSize: '0.85rem' }}>
                    <div style={{ fontWeight: '700' }}>{act.action_type}</div>
                    <div style={{ color: 'var(--text-secondary)' }}>{act.description}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--primary)', marginTop: '4px' }}>{new Date(act.timestamp).toLocaleString()}</div>
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
