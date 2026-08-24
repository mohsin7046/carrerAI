import React from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

// Pages
import LandingPage from './pages/LandingPage';
import AboutPage from './pages/AboutPage';
import HowItWorks from './pages/HowItWorks';
import PricingPage from './pages/PricingPage';
import SuccessStories from './pages/SuccessStories';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';

import DashboardPage from './pages/DashboardPage';
import AssessmentPage from './pages/AssessmentPage';
import CareerMatchResults from './pages/CareerMatchResults';
import CareerDetailsPage from './pages/CareerDetailsPage';
import SkillGapPage from './pages/SkillGapPage';
import RoadmapPage from './pages/RoadmapPage';
import LearningRecommendations from './pages/LearningRecommendations';
import AICoachPage from './pages/AICoachPage';
import ResumeAnalyzerPage from './pages/ResumeAnalyzerPage';
import InterviewPrepPage from './pages/InterviewPrepPage';
import UserProfilePage from './pages/UserProfilePage';
import FutureTrendsPage from './pages/FutureTrendsPage';
import AdminDashboardPage from './pages/AdminDashboardPage';

import { Sparkles, X, ShieldAlert, AlertCircle, Compass, Cpu, HelpCircle, Activity } from 'lucide-react';

const API_BASE_URL = 'http://localhost:8000/api';

export default function App() {
  const [currentPage, setCurrentPage] = React.useState('landing');
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [isAdmin, setIsAdmin] = React.useState(false);
  const [userToken, setUserToken] = React.useState(null);
  
  // User profile and data
  const [profile, setProfile] = React.useState(null);
  const [matches, setMatches] = React.useState([]);
  const [roadmaps, setRoadmaps] = React.useState([]);
  const [chatHistory, setChatHistory] = React.useState([]);
  
  // Auth Modal States
  const [authModalOpen, setAuthModalOpen] = React.useState(false);
  const [authModalTab, setAuthModalTab] = React.useState('login'); // 'login' or 'signup'
  const [usernameInput, setUsernameInput] = React.useState('');
  const [passwordInput, setPasswordInput] = React.useState('');
  const [emailInput, setEmailInput] = React.useState('');
  const [fullNameInput, setFullNameInput] = React.useState('');
  const [authError, setAuthError] = React.useState('');

  // Notifications
  const [backendStatus, setBackendStatus] = React.useState('checking'); // 'checking', 'connected', 'offline'
  const [notification, setNotification] = React.useState(null);

  // Selected career for detail page
  const [selectedCareerDetail, setSelectedCareerDetail] = React.useState(null);

  // Load token and profile on mount
  React.useEffect(() => {
    const savedToken = localStorage.getItem('careerdna_token');
    const savedIsAdmin = localStorage.getItem('careerdna_is_admin') === 'true';
    if (savedToken) {
      setUserToken(savedToken);
      setIsLoggedIn(true);
      setIsAdmin(savedIsAdmin);
      fetchUserData(savedToken);
    } else {
      checkBackendConnection();
    }
  }, []);

  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const checkBackendConnection = async () => {
    try {
      // Test hitting login or profiles (any endpoint)
      const res = await fetch(`${API_BASE_URL}/auth/login/`, { method: 'POST' });
      setBackendStatus('connected');
    } catch (e) {
      setBackendStatus('offline');
      console.log("Django Backend is offline. Running application in Mock Integration Mode.");
    }
  };

  const fetchUserData = async (token) => {
    try {
      const headers = { 'Authorization': `Token ${token}` };
      
      // Fetch Profile
      const profRes = await fetch(`${API_BASE_URL}/auth/profile/`, { headers });
      if (profRes.ok) {
        const profData = await profRes.json();
        setProfile(profData);
        setBackendStatus('connected');
        
        // Fetch Matches
        const matchRes = await fetch(`${API_BASE_URL}/careers/matches/`, { headers });
        if (matchRes.ok) {
          const matchData = await matchRes.json();
          setMatches(matchData);
        }

        // Fetch Roadmaps
        const rmRes = await fetch(`${API_BASE_URL}/careers/roadmap/`, { headers });
        if (rmRes.ok) {
          const rmData = await rmRes.json();
          setRoadmaps(rmData);
        }

        // Fetch Chat History
        const chatRes = await fetch(`${API_BASE_URL}/ai/coach/chat/`, { headers });
        if (chatRes.ok) {
          const chatData = await chatRes.json();
          setChatHistory(chatData);
        }
      }
    } catch (e) {
      setBackendStatus('offline');
      // If backend offline, load mock user profile data
      loadMockUserData();
    }
  };

  const loadMockUserData = () => {
    showNotification("Connected in Sandbox Mode (Offline Simulation)", "info");
    setProfile({
      full_name: "Sarah Jenkins",
      phone: "+1 (555) 019-2834",
      avatar: "avatar_dev",
      skills: ["Python", "JavaScript", "React.js", "Problem Solving", "UX Research"],
      interests: ["Artificial Intelligence", "User Experience", "Product Management"],
      mbti_personality: "INTJ",
      assessment_completed: true,
      resume_content: "Sarah Jenkins - Product Designer & Developer. Technical Skills: React, CSS, JavaScript, Figma.",
      resume_score: 78,
      resume_feedback: {
        resume_score: 78,
        ats_compatibility: "Good",
        missing_keywords: ["CI/CD Pipelines", "Containerization", "SQL Analytics"],
        section_feedback: {
          "Summary": "Add quantifiable metrics in summary.",
          "Skills": "Group technical assets logically."
        }
      }
    });

    setMatches([
      {
        career_name: "AI Engineer",
        match_percentage: 96,
        salary_range: "$110k - $175k",
        demand_level: "Critical",
        growth_potential: "+35%",
        required_skills: ["Python", "PyTorch", "LLMs", "Machine Learning"],
        description: "Designs and scales intelligent machine learning models and pipelines.",
        ai_explanation: "Your strong background in Python and interest in Artificial Intelligence makes you a perfect fit for building state-of-the-art models."
      },
      {
        career_name: "UX/UI Designer",
        match_percentage: 88,
        salary_range: "$75k - $120k",
        demand_level: "Medium",
        growth_potential: "+9%",
        required_skills: ["Figma", "User Flows", "Prototyping", "Design Systems"],
        description: "Creates intuitive and accessible user interfaces and wireframes.",
        ai_explanation: "Your interest in User Experience and proficiency in product design matches design team requirements."
      },
      {
        career_name: "Software Developer",
        match_percentage: 82,
        salary_range: "$85k - $130k",
        demand_level: "High",
        growth_potential: "+15%",
        required_skills: ["React.js", "Node.js", "JavaScript", "PostgreSQL"],
        description: "Engineers client frontends and scalable database services.",
        ai_explanation: "Proficiency in JavaScript and React guarantees immediate competence in frontend engineering roles."
      }
    ]);
  };

  // Auth Operations
  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    
    if (authModalTab === 'login') {
      try {
        const res = await fetch(`${API_BASE_URL}/auth/login/`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: usernameInput, password: passwordInput })
        });
        const data = await res.json();
        
        if (res.ok) {
          localStorage.setItem('careerdna_token', data.token);
          localStorage.setItem('careerdna_is_admin', data.user.is_staff ? 'true' : 'false');
          setUserToken(data.token);
          setIsLoggedIn(true);
          setIsAdmin(!!data.user.is_staff);
          setAuthModalOpen(false);
          setProfile(data.user.profile);
          fetchUserData(data.token);
          if (data.user.is_staff) {
            setCurrentPage('admin');
          } else {
            setCurrentPage('dashboard');
          }
          showNotification(data.user.is_staff ? "Welcome, Admin!" : "Successfully logged in!", "success");
        } else {
          setAuthError(data.error || 'Login failed.');
        }
      } catch (err) {
        // Fallback Mock Login
        setIsLoggedIn(true);
        setAuthModalOpen(false);
        loadMockUserData();
        setCurrentPage('dashboard');
      }
    } else {
      // Signup
      try {
        const res = await fetch(`${API_BASE_URL}/auth/signup/`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: usernameInput,
            password: passwordInput,
            email: emailInput,
            profile: { full_name: fullNameInput }
          })
        });
        const data = await res.json();
        
        if (res.ok) {
          localStorage.setItem('careerdna_token', data.token);
          setUserToken(data.token);
          setIsLoggedIn(true);
          setAuthModalOpen(false);
          setProfile(data.user.profile);
          fetchUserData(data.token);
          setCurrentPage('assessment');
          showNotification("Account created! Please take your career assessment.", "success");
        } else {
          setAuthError(Object.values(data).join(' '));
        }
      } catch (err) {
        // Fallback Mock Signup
        setIsLoggedIn(true);
        setAuthModalOpen(false);
        setProfile({ full_name: fullNameInput || 'Developer Candidate', assessment_completed: false });
        setCurrentPage('assessment');
        showNotification("Account simulated! Start assessment.", "success");
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('careerdna_token');
    localStorage.removeItem('careerdna_is_admin');
    setUserToken(null);
    setIsLoggedIn(false);
    setIsAdmin(false);
    setProfile(null);
    setMatches([]);
    setRoadmaps([]);
    setChatHistory([]);
    setCurrentPage('landing');
    showNotification("Logged out successfully.", "info");
  };

  // Profile update
  const handleUpdateProfile = async (updatedData) => {
    if (backendStatus === 'connected' && userToken) {
      try {
        const res = await fetch(`${API_BASE_URL}/auth/profile/`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Token ${userToken}`
          },
          body: JSON.stringify(updatedData)
        });
        if (res.ok) {
          const data = await res.json();
          setProfile(data);
          showNotification("Profile updated successfully.", "success");
        }
      } catch (err) {
        console.error(err);
      }
    } else {
      // Mock update
      setProfile({ ...profile, ...updatedData });
      showNotification("Profile simulated save.", "success");
    }
  };

  // Assessment submit
  const handleAssessmentSubmit = async (assessmentPayload) => {
    if (backendStatus === 'connected' && userToken) {
      try {
        const res = await fetch(`${API_BASE_URL}/assessment/save/`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Token ${userToken}`
          },
          body: JSON.stringify(assessmentPayload)
        });
        if (res.ok) {
          const data = await res.json();
          setProfile(data.profile);
          setMatches(data.matches);
          setCurrentPage('dashboard');
          showNotification("Assessment processed successfully!", "success");
        }
      } catch (err) {
        console.error(err);
      }
    } else {
      // Mock assessment submission
      setProfile({
        ...profile,
        skills: assessmentPayload.skills,
        interests: assessmentPayload.interests,
        mbti_personality: assessmentPayload.mbti_personality,
        academic_background: assessmentPayload.academic_background,
        assessment_completed: true
      });
      // Generate some matching careers
      const mockMatches = [
        {
          career_name: "AI Engineer",
          match_percentage: 95,
          salary_range: "$110,000 - $160,000",
          demand_level: "Critical",
          growth_potential: "+35%",
          required_skills: ["Python", "PyTorch", "LLMs", "Machine Learning"],
          description: "Builds and deploys neural network integrations.",
          ai_explanation: "Matches your programming skills and interest in artificial intelligence."
        },
        {
          career_name: "Data Scientist",
          match_percentage: 90,
          salary_range: "$95,000 - $135,000",
          demand_level: "High",
          growth_potential: "+22%",
          required_skills: ["Python", "SQL", "Statistics", "Data Visualization"],
          description: "Constructs predictive metrics and analytical reports.",
          ai_explanation: "Fits your academic scores and mathematical alignment."
        }
      ];
      setMatches(mockMatches);
      setCurrentPage('dashboard');
      showNotification("Assessment processed (Simulated matches)!", "success");
    }
  };

  // Generate Career Roadmap
  const handleGenerateRoadmap = async (careerName) => {
    if (backendStatus === 'connected' && userToken) {
      try {
        const res = await fetch(`${API_BASE_URL}/careers/roadmap/`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Token ${userToken}`
          },
          body: JSON.stringify({ career_name: careerName })
        });
        if (res.ok) {
          const data = await res.json();
          // Add to roadmaps array
          setRoadmaps([...roadmaps.filter(r => r.career_name !== careerName), data]);
          setCurrentPage('roadmap');
          showNotification("Roadmap generated successfully!", "success");
        }
      } catch (e) {
        console.error(e);
      }
    } else {
      // Mock generate roadmap
      const newMockRoadmap = {
        id: Math.random().toString(),
        career_name: careerName,
        roadmap_json: {
          career_name: careerName,
          duration: "24 Months",
          milestones: [
            {
              phase: "Foundation",
              timeline: "Months 0-6",
              title: "Establish Core Foundations",
              objectives: ["Learn Python basics", "Understand statistics algorithms"],
              actions: [
                { name: `Complete introductory certifications for ${careerName}`, status: "completed", tips: "Practice every day." },
                { name: "Set up a Github repository portfolio", status: "pending", tips: "Publish clean codes." }
              ]
            },
            {
              phase: "Intermediate",
              timeline: "Months 6-12",
              title: "Build Applied Skills",
              objectives: ["Learn industry libraries", "Build 2 medium scale apps"],
              actions: [
                { name: `Complete 3 portfolio projects in ${careerName}`, status: "pending", tips: "Solve architectural issues." }
              ]
            }
          ]
        }
      };
      setRoadmaps([...roadmaps.filter(r => r.career_name !== careerName), newMockRoadmap]);
      setCurrentPage('roadmap');
      showNotification("Roadmap generated (Simulated data)!", "success");
    }
  };

  // Update Roadmap Checklist
  const handleUpdateRoadmapAction = async (roadmapId, updatedJson) => {
    if (backendStatus === 'connected' && userToken) {
      try {
        const res = await fetch(`${API_BASE_URL}/careers/roadmap/`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Token ${userToken}`
          },
          body: JSON.stringify({
            career_name: updatedJson.career_name,
            roadmap_json: updatedJson
          })
        });
        if (res.ok) {
          const data = await res.json();
          setRoadmaps(roadmaps.map(r => r.id === roadmapId ? data : r));
        }
      } catch (err) {
        console.error(err);
      }
    } else {
      // Mock update
      setRoadmaps(roadmaps.map(r => r.id === roadmapId ? { ...r, roadmap_json: updatedJson } : r));
    }
  };

  // Get Skill Gap Analysis
  const handleGetSkillGap = async (careerName) => {
    if (backendStatus === 'connected' && userToken) {
      try {
        const res = await fetch(`${API_BASE_URL}/ai/skill-gap/?career=${encodeURIComponent(careerName)}`, {
          headers: { 'Authorization': `Token ${userToken}` }
        });
        if (res.ok) {
          return await res.json();
        }
      } catch (e) {
        console.error(e);
      }
    }
    
    // Mock Fallback
    return {
      career_name: careerName,
      gap_score: 65,
      current_skills: profile?.skills || ["Python", "JavaScript"],
      required_skills: ["Python", "PyTorch", "SQL", "Docker", "System Design"],
      missing_skills: ["PyTorch", "Docker", "System Design"],
      recommendations: {
        courses: [
          { skill: "PyTorch", course_title: "PyTorch Deep Learning bootcamp", provider: "Udacity", duration: "6 Weeks", relevance: "Critical" },
          { skill: "Docker", course_title: "Docker Containerization Essentials", provider: "Coursera", duration: "3 Weeks", relevance: "Medium" }
        ]
      }
    };
  };

  // AI Coach Messages
  const handleSendCoachMessage = async (messageText) => {
    const userMsg = { sender: 'user', message: messageText };
    setChatHistory([...chatHistory, userMsg]);
    
    if (backendStatus === 'connected' && userToken) {
      try {
        const res = await fetch(`${API_BASE_URL}/ai/coach/chat/`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Token ${userToken}`
          },
          body: JSON.stringify({ message: messageText })
        });
        if (res.ok) {
          const data = await res.json();
          setChatHistory(prev => [...prev, data]);
        }
      } catch (err) {
        console.error(err);
      }
    } else {
      // Mock Coach Response
      setTimeout(() => {
        const mockResponse = {
          sender: 'coach',
          message: `To grow in ${matches[0]?.career_name || 'your target role'}, focus on strengthening technical portfolios. Make sure you learn the fundamental libraries (e.g. PyTorch, Docker) and keep practicing system architectures. You can test your responses inside our Interview Intelligence panel on the sidebar!`
        };
        setChatHistory(prev => [...prev, mockResponse]);
      }, 1000);
    }
  };

  // Analyze Resume
  const handleAnalyzeResume = async (resumeText, targetRole) => {
    if (backendStatus === 'connected' && userToken) {
      try {
        const res = await fetch(`${API_BASE_URL}/ai/resume/analyze/`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Token ${userToken}`
          },
          body: JSON.stringify({ resume_text: resumeText, target_role: targetRole })
        });
        if (res.ok) {
          const data = await res.json();
          // Update profile with scanned information
          setProfile({
            ...profile,
            resume_content: resumeText,
            resume_score: data.resume_score,
            resume_feedback: data
          });
          showNotification("Resume evaluated successfully!", "success");
          return data;
        }
      } catch (e) {
        console.error(e);
      }
    }

    // Mock resume scanner
    const mockAnalysis = {
      resume_score: 82,
      ats_compatibility: "Good",
      missing_keywords: ["Containerization", "REST APIs", "Unit Testing", "System Architectures"],
      section_feedback: {
        "Summary": "Explain quantitative details regarding projects built.",
        "Experience": "Use strong active action verbs (e.g. 'Engineered', 'Optimized')."
      }
    };
    setProfile({
      ...profile,
      resume_content: resumeText,
      resume_score: 82,
      resume_feedback: mockAnalysis
    });
    showNotification("Resume analyzed (Simulated results)!", "success");
    return mockAnalysis;
  };

  // Start Mock Interview
  const handleStartInterview = async (role) => {
    if (backendStatus === 'connected' && userToken) {
      try {
        const res = await fetch(`${API_BASE_URL}/ai/interview/start/`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Token ${userToken}`
          },
          body: JSON.stringify({ role })
        });
        if (res.ok) {
          return await res.json();
        }
      } catch (err) {
        console.error(err);
      }
    }

    // Mock interview startup
    return {
      id: Math.random().toString(),
      role,
      questions_answers: [
        { question: `Can you explain your experience building applications for the role: ${role}?` },
        { question: "What was the most challenging backend issue you debugged, and what actions did you take?" },
        { question: "How do you coordinate with UI developers to structure REST API parameters?" }
      ]
    };
  };

  // Submit Mock Interview Answers
  const handleSubmitInterview = async (sessionId, questionsAnswers) => {
    if (backendStatus === 'connected' && userToken) {
      try {
        const res = await fetch(`${API_BASE_URL}/ai/interview/submit/`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Token ${userToken}`
          },
          body: JSON.stringify({ session_id: sessionId, questions_answers: questionsAnswers })
        });
        if (res.ok) {
          showNotification("Interview evaluated successfully!", "success");
          return await res.json();
        }
      } catch (err) {
        console.error(err);
      }
    }

    // Mock Evaluation feedback
    return {
      feedback_json: {
        confidence_score: 85,
        communication_analysis: "Clear conceptual descriptions and vocabulary. Answers represent standard system definitions.",
        strengths: ["Honest analysis of tech boundaries", "Clear developer workflows"],
        weaknesses: ["Lacked metrics about outcome results"],
        tips: ["Utilize the STAR framework (Situation, Task, Action, Result) in behavioral questions."]
      }
    };
  };

  const handleSelectCareerDetail = (careerObj) => {
    setSelectedCareerDetail(careerObj);
    setCurrentPage('career-details');
  };

  // Helper to resolve public pages vs dashboard views
  const isDashboardView = [
    'dashboard', 'assessment', 'matches', 'career-details', 'skill-gap', 
    'roadmap', 'learning-recs', 'ai-coach', 'resume-analyzer', 
    'interview-prep', 'profile-settings', 'future-trends', 'admin'
  ].includes(currentPage);


  const activeRoadmapNames = roadmaps.map(r => r.career_name);

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      <div className="bg-mesh" />

      {/* Global Notifications Alert */}
      {notification && (
        <div style={{
          position: 'fixed',
          top: '30px',
          right: '30px',
          padding: '14px 20px',
          background: notification.type === 'success' ? 'var(--success)' : notification.type === 'danger' ? 'var(--danger)' : 'var(--bg-panel)',
          color: '#fff',
          borderRadius: '12px',
          zIndex: 1000,
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontSize: '0.9rem',
          border: '1px solid rgba(255,255,255,0.08)'
        }} className="fade-in">
          <Sparkles size={16} />
          <span>{notification.message}</span>
        </div>
      )}

      {/* Auth Modal Overlay */}
      {authModalOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          background: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(8px)',
          zIndex: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px'
        }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '440px', position: 'relative', background: '#1E293B', padding: '40px 30px' }}>
            <button 
              onClick={() => setAuthModalOpen(false)}
              style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
            >
              <X size={20} />
            </button>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '20px', marginBottom: '24px', borderBottom: '1px solid var(--border-glass)', paddingBottom: '10px' }}>
              <button 
                onClick={() => setAuthModalTab('login')}
                style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', fontWeight: 'bold', color: authModalTab === 'login' ? 'var(--cyan)' : 'var(--text-muted)' }}
              >
                Sign In
              </button>
              <button 
                onClick={() => setAuthModalTab('signup')}
                style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', fontWeight: 'bold', color: authModalTab === 'signup' ? 'var(--cyan)' : 'var(--text-muted)' }}
              >
                Create Account
              </button>
            </div>

            {authError && (
              <p style={{ color: 'var(--danger)', fontSize: '0.8rem', background: 'rgba(239,68,68,0.1)', padding: '10px', borderRadius: '6px', marginBottom: '16px' }}>{authError}</p>
            )}

            <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {authModalTab === 'signup' && (
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '6px' }}>Full Name</label>
                  <input required type="text" className="form-input" placeholder="Sarah Jenkins" value={fullNameInput} onChange={e => setFullNameInput(e.target.value)} />
                </div>
              )}
              
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '6px' }}>Username</label>
                <input required type="text" className="form-input" placeholder="sarah_dev" value={usernameInput} onChange={e => setUsernameInput(e.target.value)} />
              </div>

              {authModalTab === 'signup' && (
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '6px' }}>Email</label>
                  <input required type="email" className="form-input" placeholder="sarah@example.com" value={emailInput} onChange={e => setEmailInput(e.target.value)} />
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '6px' }}>Password</label>
                <input required type="password" className="form-input" placeholder="********" value={passwordInput} onChange={e => setPasswordInput(e.target.value)} />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
                {authModalTab === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Main Layout Routing */}
      {isLoggedIn && isDashboardView ? (
        /* AUTHENTICATED DASHBOARD SHELL */
        <div className="dashboard-layout">
          <Sidebar 
            currentPage={currentPage} 
            setCurrentPage={setCurrentPage} 
            onLogout={handleLogout} 
            profile={profile}
            isAdmin={isAdmin}
          />
          <main className="dashboard-content">
            {currentPage === 'dashboard' && <DashboardPage profile={profile} matches={matches} setCurrentPage={setCurrentPage} />}
            {currentPage === 'assessment' && <AssessmentPage profile={profile} onSubmitAssessment={handleAssessmentSubmit} />}
            {currentPage === 'matches' && (
              <CareerMatchResults 
                matches={matches} 
                onSelectCareer={handleSelectCareerDetail} 
                onGenerateRoadmap={handleGenerateRoadmap}
                activeRoadmapNames={activeRoadmapNames}
              />
            )}
            {currentPage === 'career-details' && (
              <CareerDetailsPage 
                career={selectedCareerDetail} 
                onBack={() => setCurrentPage('matches')}
                onGenerateRoadmap={handleGenerateRoadmap}
                activeRoadmapNames={activeRoadmapNames}
              />
            )}
            {currentPage === 'skill-gap' && <SkillGapPage profile={profile} matches={matches} onGetSkillGap={handleGetSkillGap} />}
            {currentPage === 'roadmap' && (
              <RoadmapPage 
                matches={matches} 
                roadmaps={roadmaps} 
                onGenerateRoadmap={handleGenerateRoadmap}
                onUpdateRoadmapAction={handleUpdateRoadmapAction}
              />
            )}
            {currentPage === 'learning-recs' && <LearningRecommendations matches={matches} />}
            {currentPage === 'ai-coach' && <AICoachPage chatHistory={chatHistory} onSendMessage={handleSendCoachMessage} />}
            {currentPage === 'resume-analyzer' && <ResumeAnalyzerPage profile={profile} onAnalyzeResume={handleAnalyzeResume} />}
            {currentPage === 'interview-prep' && (
              <InterviewPrepPage 
                matches={matches} 
                onStartInterview={handleStartInterview} 
                onSubmitInterview={handleSubmitInterview}
              />
            )}
            {currentPage === 'profile-settings' && <UserProfilePage profile={profile} onUpdateProfile={handleUpdateProfile} />}
            {currentPage === 'future-trends' && <FutureTrendsPage />}
            {currentPage === 'admin' && (
              isAdmin 
                ? <AdminDashboardPage userToken={userToken} />
                : <div style={{ padding: '60px', textAlign: 'center' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🚫</div>
                    <h2 style={{ color: 'var(--danger)', marginBottom: '8px' }}>Access Denied</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>This page is restricted to administrators only.</p>
                    <button className="btn btn-primary" onClick={() => setCurrentPage('dashboard')}>Go to Dashboard</button>
                  </div>
            )}
          </main>
        </div>
      ) : (
        /* PUBLIC MARKETING LAYOUT */
        <div>
          <Navbar 
            currentPage={currentPage} 
            setCurrentPage={setCurrentPage} 
            isLoggedIn={isLoggedIn}
            onLogout={handleLogout}
            onOpenAuth={(tab) => { setAuthModalTab(tab); setAuthModalOpen(true); }}
          />

          <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 20px' }}>
            {currentPage === 'landing' && <LandingPage setCurrentPage={setCurrentPage} onOpenAuth={(tab) => { setAuthModalTab(tab); setAuthModalOpen(true); }} />}
            {currentPage === 'about' && <AboutPage />}
            {currentPage === 'how-it-works' && <HowItWorks onOpenAuth={(tab) => { setAuthModalTab(tab); setAuthModalOpen(true); }} />}
            {currentPage === 'pricing' && <PricingPage onOpenAuth={(tab) => { setAuthModalTab(tab); setAuthModalOpen(true); }} />}
            {currentPage === 'success-stories' && <SuccessStories />}
            {currentPage === 'blog' && <BlogPage />}
            {currentPage === 'contact' && <ContactPage />}
          </main>

          {/* Public Footer */}
          <footer style={{
            borderTop: '1px solid var(--border-glass)',
            padding: '40px 20px',
            textAlign: 'center',
            marginTop: '100px',
            color: 'var(--text-muted)',
            fontSize: '0.85rem'
          }}>
            <p style={{ marginBottom: '10px' }}>&copy; 2026 CareerDNA AI - Discover Your Future, Powered by AI.</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
              <span style={{ cursor: 'pointer' }} onClick={() => setCurrentPage('about')}>About</span>
              <span style={{ cursor: 'pointer' }} onClick={() => setCurrentPage('pricing')}>Pricing</span>
              <span style={{ cursor: 'pointer' }} onClick={() => setCurrentPage('blog')}>Blog</span>
              <span style={{ cursor: 'pointer' }} onClick={() => setCurrentPage('contact')}>Contact Support</span>
            </div>
          </footer>
        </div>
      )}
    </div>
  );
}
