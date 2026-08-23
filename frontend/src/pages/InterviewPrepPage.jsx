import React from 'react';
import { Video, ShieldCheck, AlertCircle, Loader, MessageSquare, Award, ArrowRight, ArrowLeft } from 'lucide-react';

export default function InterviewPrepPage({ matches, onStartInterview, onSubmitInterview }) {
  const [selectedRole, setSelectedRole] = React.useState(matches && matches.length > 0 ? matches[0].career_name : 'Software Developer');
  const [session, setSession] = React.useState(null);
  const [currentIdx, setCurrentIdx] = React.useState(0);
  const [answers, setAnswers] = React.useState([]); // list of strings
  
  const [loading, setLoading] = React.useState(false);
  const [evalLoading, setEvalLoading] = React.useState(false);
  const [evaluation, setEvaluation] = React.useState(null);

  React.useEffect(() => {
    if (matches && matches.length > 0 && !selectedRole) {
      setSelectedRole(matches[0].career_name);
    }
  }, [matches]);

  const handleStart = async () => {
    setLoading(true);
    setEvaluation(null);
    try {
      const data = await onStartInterview(selectedRole);
      setSession(data);
      setCurrentIdx(0);
      // Initialize empty answers array matching the questions length
      setAnswers(new Array(data.questions_answers.length).fill(''));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (text) => {
    const updated = [...answers];
    updated[currentIdx] = text;
    setAnswers(updated);
  };

  const handleNext = () => {
    if (currentIdx < session.questions_answers.length - 1) {
      setCurrentIdx(currentIdx + 1);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
    }
  };

  const handleSubmit = async () => {
    // Map answers into questions_answers structure required by backend
    const questionsAnswersPayload = session.questions_answers.map((qa, index) => ({
      question: qa.question,
      answer: answers[index] || 'No response provided.'
    }));

    setEvalLoading(true);
    try {
      const result = await onSubmitInterview(session.id, questionsAnswersPayload);
      setEvaluation(result.feedback_json);
      setSession(null); // Clear active session to show results screen
    } catch (e) {
      console.error(e);
    } finally {
      setEvalLoading(false);
    }
  };

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      {/* Header */}
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>
          Interview <span className="gradient-text">Intelligence</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>
          Simulate standard coding, system architecture, and behavioral questions with immediate AI scores and improvement tips.
        </p>
      </div>

      {loading ? (
        <div className="glass-card" style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}>
          <Loader size={30} style={{ animation: 'spin 2s linear infinite' }} className="text-cyan" />
        </div>
      ) : session ? (
        /* ACTIVE INTERVIEW PANEL */
        <div className="grid-3" style={{ alignItems: 'start' }}>
          
          {/* Question panel (Span 2) */}
          <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '24px' }} className="col-span-2">
            <div className="glass-card" style={{ minHeight: '380px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--cyan)', fontWeight: 'bold' }}>QUESTION {currentIdx + 1} OF {session.questions_answers.length}</span>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginTop: '8px', lineHeight: '1.4', minHeight: '60px' }}>
                  {session.questions_answers[currentIdx].question}
                </h3>

                <textarea 
                  rows={8} 
                  className="form-input" 
                  value={answers[currentIdx] || ''} 
                  onChange={(e) => handleAnswerChange(e.target.value)} 
                  placeholder="Type your response to the question in detail..."
                  style={{ resize: 'none', width: '100%', marginTop: '20px' }}
                />
              </div>

              {/* Navigation controls */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px' }}>
                <button className="btn btn-secondary" onClick={handlePrev} disabled={currentIdx === 0}>
                  <ArrowLeft size={16} /> Prev
                </button>

                {currentIdx === session.questions_answers.length - 1 ? (
                  <button className="btn btn-primary" onClick={handleSubmit} disabled={evalLoading}>
                    {evalLoading ? <Loader size={16} style={{ animation: 'spin 1.5s linear' }} /> : 'Submit Interview'}
                  </button>
                ) : (
                  <button className="btn btn-primary" onClick={handleNext}>
                    Next <ArrowRight size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Question progress sidebar */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: '800', borderBottom: '1px solid var(--border-glass)', paddingBottom: '12px' }}>Question Guide</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {session.questions_answers.map((qa, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIdx(index)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '10px', width: '100%', padding: '10px 12px',
                    background: index === currentIdx ? 'rgba(109, 93, 252, 0.1)' : 'transparent',
                    border: index === currentIdx ? '1px solid var(--primary)' : '1px solid transparent',
                    borderRadius: '8px', cursor: 'pointer', textAlign: 'left', color: '#fff', fontSize: '0.82rem'
                  }}
                >
                  <div style={{
                    width: '20px', height: '20px', borderRadius: '50%',
                    background: answers[index] ? 'var(--success)' : 'rgba(255,255,255,0.05)',
                    fontSize: '0.75rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: answers[index] ? '#fff' : 'var(--text-muted)'
                  }}>{index + 1}</div>
                  <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', flex: 1 }}>{qa.question}</span>
                </button>
              ))}
            </div>
          </div>

        </div>
      ) : evaluation ? (
        /* EVALUATION RESULTS PANEL */
        <div className="grid-3" style={{ alignItems: 'start' }}>
          
          {/* Main Feedback panel (Span 2) */}
          <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '24px' }} className="col-span-2">
            
            {/* Communication Analysis */}
            <div className="glass-card">
              <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MessageSquare size={18} className="text-cyan" /> Communication Analysis
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                {evaluation.communication_analysis}
              </p>
            </div>

            {/* Strengths and Weaknesses */}
            <div className="grid-2">
              <div className="glass-card">
                <h4 style={{ fontSize: '1rem', fontWeight: '800', marginBottom: '12px', color: 'var(--success)' }}>Strengths</h4>
                <ul style={{ paddingLeft: '20px', fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {evaluation.strengths?.map((str, idx) => <li key={idx}>{str}</li>)}
                </ul>
              </div>
              <div className="glass-card">
                <h4 style={{ fontSize: '1rem', fontWeight: '800', marginBottom: '12px', color: 'var(--cyan)' }}>Areas to Improve</h4>
                <ul style={{ paddingLeft: '20px', fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {evaluation.weaknesses?.map((weak, idx) => <li key={idx}>{weak}</li>)}
                </ul>
              </div>
            </div>

            {/* Detailed tips */}
            <div className="glass-card">
              <h4 style={{ fontSize: '1rem', fontWeight: '800', marginBottom: '15px' }}>Actionable Question Tips</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                {evaluation.tips?.map((tip, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                    <span style={{ color: 'var(--primary)' }}>&#10148;</span>
                    <p>{tip}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Restart Button */}
            <div style={{ textAlign: 'left' }}>
              <button className="btn btn-primary" onClick={handleStart}>
                Start New Mock Interview
              </button>
            </div>
          </div>

          {/* Score card */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="glass-card" style={{
              background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)',
              textAlign: 'center',
              padding: '30px'
            }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Confidence Score</span>
              <h2 style={{ fontSize: '3.6rem', fontWeight: '800', color: 'var(--success)', margin: '10px 0' }}>{evaluation.confidence_score}</h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: '500' }}>Out of 100 points</span>
            </div>
          </div>

        </div>
      ) : (
        /* LANDING / SELECTOR PANEL */
        <div className="glass-card" style={{ textAlign: 'center', padding: '60px 20px' }}>
          <Video size={40} className="text-cyan" style={{ marginBottom: '15px' }} />
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '8px' }}>Launch AI Mock Interview</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '24px', maxWidth: '450px', margin: '0 auto 24px auto' }}>
            Practice interview questions with real-time feedback based on keywords and metrics. Choose a target role to start.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '30px' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Interview Role:</span>
            <select 
              className="form-input" 
              value={selectedRole} 
              onChange={(e) => setSelectedRole(e.target.value)}
              style={{ width: '220px', background: 'var(--bg-deep)' }}
            >
              {matches && matches.length > 0 ? (
                matches.map((m, idx) => (
                  <option key={idx} value={m.career_name}>{m.career_name}</option>
                ))
              ) : (
                <>
                  <option value="Software Developer">Software Developer</option>
                  <option value="Data Scientist">Data Scientist</option>
                  <option value="AI Engineer">AI Engineer</option>
                </>
              )}
            </select>
          </div>

          <button className="btn btn-primary" onClick={handleStart}>
            Begin Assessment Session
          </button>
        </div>
      )}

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
