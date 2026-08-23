import React from 'react';
import { FileText, Search, ShieldCheck, AlertCircle, Loader, RefreshCw, UploadCloud } from 'lucide-react';

export default function ResumeAnalyzerPage({ profile, onAnalyzeResume }) {
  const [resumeText, setResumeText] = React.useState(profile.resume_content || '');
  const [targetRole, setTargetRole] = React.useState('Software Developer');
  const [loading, setLoading] = React.useState(false);
  
  // Use saved feedback or null
  const [analysis, setAnalysis] = React.useState(profile.resume_feedback?.resume_score ? profile.resume_feedback : null);

  const handleScan = async (e) => {
    e.preventDefault();
    if (!resumeText.trim()) return;

    setLoading(true);
    try {
      const data = await onAnalyzeResume(resumeText, targetRole);
      setAnalysis(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setResumeText('');
    setAnalysis(null);
  };

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>
          Resume <span className="gradient-text">ATS Analyzer</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>
          Scan your resume against your target career to check keyword matches and formatting guidelines.
        </p>
      </div>

      <div className="grid-3" style={{ alignItems: 'start' }}>
        
        {/* Left Side: Input Paste Area (Span 2) */}
        <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '24px' }} className="col-span-2">
          <div className="glass-card">
            <h3 style={{ fontSize: '1.15rem', fontWeight: '800', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <UploadCloud size={18} className="text-cyan" /> Paste Resume Content
            </h3>

            <form onSubmit={handleScan} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px' }}>Target Career Role</label>
                <input 
                  required 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. AI Engineer, Data Scientist, UX Designer..."
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px' }}>Resume Text Content</label>
                <textarea 
                  required 
                  rows={10} 
                  className="form-input" 
                  placeholder="Paste the raw text of your resume here (Ctrl+V)..."
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  style={{ resize: 'none', fontFamily: 'monospace', fontSize: '0.85rem' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  disabled={loading || !resumeText.trim()}
                  style={{ flex: 1 }}
                >
                  {loading ? (
                    <>
                      <Loader size={16} style={{ animation: 'spin 1.5s linear infinite' }} /> Analyzing Resume...
                    </>
                  ) : (
                    'Analyze ATS Compatibility'
                  )}
                </button>
                <button type="button" className="btn btn-secondary" onClick={handleClear} disabled={loading}>
                  Clear
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Side: Results panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {analysis ? (
            <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              {/* Score card */}
              <div className="glass-card" style={{
                background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)',
                textAlign: 'center',
                padding: '30px'
              }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>ATS Match Score</span>
                <h2 style={{ fontSize: '3.6rem', fontWeight: '800', color: 'var(--cyan)', margin: '10px 0' }}>{analysis.resume_score}</h2>
                <span style={{
                  background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-glass)',
                  padding: '4px 12px', borderRadius: '100px', fontSize: '0.8rem', fontWeight: 'bold'
                }}>
                  Rating: {analysis.ats_compatibility}
                </span>
              </div>

              {/* Missing keywords list */}
              <div className="glass-card">
                <h4 style={{ fontSize: '0.95rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '15px' }} className="text-cyan">
                  <AlertCircle size={16} /> Missing Keywords
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {analysis.missing_keywords?.map((kw, idx) => (
                    <span key={idx} style={{
                      padding: '3px 8px', background: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.2)',
                      borderRadius: '6px', fontSize: '0.75rem', color: 'var(--text-secondary)'
                    }}>{kw}</span>
                  ))}
                </div>
              </div>

              {/* Section Suggestions */}
              <div className="glass-card">
                <h4 style={{ fontSize: '0.95rem', fontWeight: '800', marginBottom: '15px' }}>Section Recommendations</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.82rem' }}>
                  {Object.entries(analysis.section_feedback || {}).map(([section, tips], idx) => (
                    <div key={idx} style={{ borderBottom: '1px solid var(--border-glass)', paddingBottom: '10px' }}>
                      <span style={{ fontWeight: 'bold', color: 'var(--primary)', textTransform: 'uppercase', fontSize: '0.7rem' }}>{section}</span>
                      <p style={{ color: 'var(--text-secondary)', marginTop: '4px', lineHeight: '1.4' }}>{tips}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ) : (
            <div className="glass-card" style={{ textAlign: 'center', padding: '50px 20px', color: 'var(--text-muted)' }}>
              <FileText size={40} style={{ marginBottom: '15px', color: 'var(--primary)' }} />
              <h4 style={{ fontSize: '1rem', fontWeight: '800', color: '#fff', marginBottom: '6px' }}>Analysis Pending</h4>
              <p style={{ fontSize: '0.85rem' }}>Paste your resume text and target career on the left, then click analyze to check keywords.</p>
            </div>
          )}
        </div>

      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @media (max-width: 1024px) {
          .col-span-2 { grid-column: span 3 !important; }
        }
      `}</style>
    </div>
  );
}
