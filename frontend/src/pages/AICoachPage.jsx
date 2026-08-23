import React from 'react';
import { Send, Sparkles, User, Cpu, Loader, AlertTriangle } from 'lucide-react';

export default function AICoachPage({ chatHistory, onSendMessage, isLoading }) {
  const [inputText, setInputText] = React.useState('');
  const chatEndRef = React.useRef(null);

  React.useEffect(() => {
    // Scroll to bottom on new messages
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isLoading]);

  const handleSend = (e) => {
    if (e) e.preventDefault();
    if (!inputText.trim() || isLoading) return;
    onSendMessage(inputText);
    setInputText('');
  };

  const suggestions = [
    "Give me tips on how to prepare for an Interview.",
    "What are the best strategies to fix my resume?",
    "Suggest a learning roadmap study plan.",
    "Which soft skills should I highlight in tech?"
  ];

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 100px)', gap: '20px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>
            AI Career <span className="gradient-text">DNA Coach</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>
            Ask questions regarding interview tactics, salary ranges, and resume critiques.
          </p>
        </div>
      </div>

      {/* Main Chat Sandbox */}
      <div className="glass-card" style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '24px',
        overflow: 'hidden',
        background: 'rgba(30, 41, 59, 0.4)'
      }}>
        {/* Messages viewport */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          paddingRight: '10px',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          marginBottom: '20px'
        }}>
          {chatHistory.length === 0 ? (
            <div style={{
              textAlign: 'center', margin: 'auto', maxWidth: '440px', display: 'flex',
              flexDirection: 'column', alignItems: 'center', gap: '16px'
            }}>
              <div style={{
                background: 'linear-gradient(135deg, var(--indigo) 0%, var(--primary) 100%)',
                padding: '16px', borderRadius: '50%', color: '#fff', boxShadow: '0 0 20px var(--primary-glow)'
              }}>
                <Cpu size={32} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '800' }}>Meet DNA Coach</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                I can help you build study timelines, critique your resume sections, and review behavioral interview answers. Try clicking a suggestion below!
              </p>
            </div>
          ) : (
            chatHistory.map((msg, index) => {
              const isCoach = msg.sender === 'coach';
              return (
                <div 
                  key={index} 
                  style={{
                    display: 'flex', gap: '12px', alignItems: 'flex-start',
                    alignSelf: isCoach ? 'flex-start' : 'flex-end',
                    maxWidth: '75%',
                    flexDirection: isCoach ? 'row' : 'row-reverse'
                  }}
                >
                  {/* Icon Avatar */}
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '50%',
                    background: isCoach ? 'linear-gradient(135deg, var(--indigo) 0%, var(--primary) 100%)' : 'rgba(255,255,255,0.05)',
                    border: isCoach ? 'none' : '1px solid var(--border-glass)',
                    display: 'flex', alignItems: 'center', justifyStyle: 'center', justifyContent: 'center', flexShrink: 0,
                    color: '#fff'
                  }}>
                    {isCoach ? <Cpu size={16} /> : <User size={16} />}
                  </div>

                  {/* Speech bubble */}
                  <div style={{
                    padding: '14px 18px',
                    borderRadius: isCoach ? '0 16px 16px 16px' : '16px 0 16px 16px',
                    background: isCoach ? 'rgba(255,255,255,0.02)' : 'var(--primary)',
                    border: isCoach ? '1px solid var(--border-glass)' : 'none',
                    color: '#fff',
                    fontSize: '0.92rem',
                    lineHeight: '1.6',
                    whiteSpace: 'pre-wrap'
                  }}>
                    {msg.message}
                  </div>
                </div>
              );
            })
          )}

          {/* AI Processing Bubble */}
          {isLoading && (
            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', alignSelf: 'flex-start' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--indigo) 0%, var(--primary) 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>
                <Cpu size={16} className="text-white" />
              </div>
              <div style={{
                padding: '12px 18px', borderRadius: '0 16px 16px 16px',
                background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-glass)',
                display: 'flex', alignItems: 'center', gap: '8px'
              }}>
                <Loader size={16} style={{ animation: 'spin 1.5s linear infinite' }} className="text-cyan" />
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Coach is thinking...</span>
              </div>
            </div>
          )}
          
          <div ref={chatEndRef} />
        </div>

        {/* Suggestion Chips */}
        {chatHistory.length === 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '15px' }}>
            {suggestions.map((s, idx) => (
              <button
                key={idx}
                onClick={() => { setInputText(s); }}
                style={{
                  background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-glass)',
                  borderRadius: '100px', padding: '6px 14px', fontSize: '0.8rem', color: 'var(--text-secondary)',
                  cursor: 'pointer', transition: 'var(--transition-smooth)'
                }}
                onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--primary)'; }}
                onMouseOut={(e) => { e.currentTarget.style.borderColor = 'var(--border-glass)'; }}
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Text Input area */}
        <form onSubmit={handleSend} style={{ display: 'flex', gap: '12px', borderTop: '1px solid var(--border-glass)', paddingTop: '16px' }}>
          <input
            type="text"
            className="form-input"
            placeholder="Type your question to DNA Coach..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isLoading}
            style={{ borderRadius: '10px' }}
          />
          <button type="submit" className="btn btn-primary" style={{ padding: '0 20px', borderRadius: '10px' }} disabled={isLoading}>
            <Send size={16} />
          </button>
        </form>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
