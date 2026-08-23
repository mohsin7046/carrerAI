import React from 'react';
import { Milestone, CheckSquare, Square, Star, HelpCircle, Sparkles, Loader } from 'lucide-react';

export default function RoadmapPage({ matches, roadmaps, onGenerateRoadmap, onUpdateRoadmapAction }) {
  const [selectedCareer, setSelectedCareer] = React.useState('');
  const [activeRoadmap, setActiveRoadmap] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  // Set default career selection
  React.useEffect(() => {
    if (matches && matches.length > 0 && !selectedCareer) {
      // Pick first roadmap, or first match
      if (roadmaps && roadmaps.length > 0) {
        setSelectedCareer(roadmaps[0].career_name);
      } else {
        setSelectedCareer(matches[0].career_name);
      }
    }
  }, [matches, roadmaps]);

  // Find active roadmap object when selectedCareer or roadmaps change
  React.useEffect(() => {
    if (selectedCareer) {
      const found = (roadmaps || []).find(r => r.career_name === selectedCareer);
      if (found) {
        setActiveRoadmap(found);
      } else {
        setActiveRoadmap(null);
      }
    }
  }, [selectedCareer, roadmaps]);

  const handleGenerate = async () => {
    if (!selectedCareer) return;
    setLoading(true);
    try {
      await onGenerateRoadmap(selectedCareer);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const toggleActionStatus = (milestoneIdx, actionIdx) => {
    if (!activeRoadmap) return;
    
    // Deep clone active roadmap data structure
    const updatedJson = JSON.parse(JSON.stringify(activeRoadmap.roadmap_json));
    const action = updatedJson.milestones[milestoneIdx].actions[actionIdx];
    action.status = action.status === 'completed' ? 'pending' : 'completed';

    onUpdateRoadmapAction(activeRoadmap.id, updatedJson);
  };

  // Calculate overall completed tasks percentage
  const calculateProgress = () => {
    if (!activeRoadmap || !activeRoadmap.roadmap_json.milestones) return 0;
    let total = 0;
    let completed = 0;
    
    activeRoadmap.roadmap_json.milestones.forEach(m => {
      (m.actions || []).forEach(a => {
        total++;
        if (a.status === 'completed') completed++;
      });
    });
    
    return total === 0 ? 0 : Math.round((completed / total) * 100);
  };

  const progressPercent = calculateProgress();

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      {/* Header and selector */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>
            Career <span className="gradient-text">DNA Roadmap</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>
            Personalized learning path and project checklist.
          </p>
        </div>

        {/* Dropdown Selection */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Target Career:</span>
          <select 
            className="form-input" 
            value={selectedCareer} 
            onChange={(e) => setSelectedCareer(e.target.value)}
            style={{ width: '220px', background: 'var(--bg-deep)' }}
          >
            {matches && matches.length > 0 ? (
              matches.map((m, idx) => (
                <option key={idx} value={m.career_name}>{m.career_name}</option>
              ))
            ) : (
              <option value="">No careers available</option>
            )}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="glass-card" style={{ display: 'flex', justifyContent: 'center', padding: '60px' }}>
          <Loader size={30} style={{ animation: 'spin 2s linear infinite' }} className="text-cyan" />
        </div>
      ) : activeRoadmap ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          
          {/* Progress gauge card */}
          <div className="glass-card" style={{
            background: 'linear-gradient(90deg, rgba(79, 70, 229, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '24px'
          }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '800' }}>Roadmap Progress</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '4px' }}>
                Complete actions below to track your transition timeline.
              </p>
            </div>
            <div style={{ width: '250px', textAlign: 'right' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '8px' }}>
                <span>Milestones Checked</span>
                <span className="text-cyan">{progressPercent}%</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden' }}>
                <div style={{ width: `${progressPercent}%`, height: '100%', background: 'linear-gradient(90deg, var(--primary) 0%, var(--cyan) 100%)', transition: 'width 0.3s ease' }} />
              </div>
            </div>
          </div>

          {/* Chronological Milestones Timeline */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', position: 'relative' }}>
            {/* vertical timeline bar */}
            <div style={{
              position: 'absolute',
              left: '29px',
              top: '30px',
              bottom: '30px',
              width: '2px',
              background: 'rgba(255,255,255,0.05)',
              zIndex: 1
            }} />

            {activeRoadmap.roadmap_json.milestones?.map((milestone, mIdx) => (
              <div key={mIdx} style={{ display: 'flex', gap: '20px', position: 'relative', zIndex: 2 }}>
                {/* Bullet indicator */}
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  background: 'var(--bg-panel)',
                  border: '2px solid var(--border-glass)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  fontSize: '0.9rem',
                  color: 'var(--cyan)',
                  flexShrink: 0
                }}>
                  M{mIdx + 1}
                </div>

                {/* Milestone Details Card */}
                <div className="glass-card" style={{ flex: 1, background: 'rgba(30, 41, 59, 0.45)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-glass)', paddingBottom: '12px', marginBottom: '16px' }}>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--cyan)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        {milestone.phase} ({milestone.timeline})
                      </span>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: '800', marginTop: '2px' }}>{milestone.title}</h3>
                    </div>
                  </div>

                  {/* Core objectives */}
                  <div style={{ marginBottom: '20px' }}>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px' }}>Key Objectives:</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {milestone.objectives?.map((obj, oIdx) => (
                        <span key={oIdx} style={{ padding: '4px 10px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-glass)', borderRadius: '6px', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                          {obj}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions Check List */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Action Checklists:</p>
                    {milestone.actions?.map((action, aIdx) => {
                      const completed = action.status === 'completed';
                      return (
                        <div 
                          key={aIdx}
                          onClick={() => toggleActionStatus(mIdx, aIdx)}
                          style={{
                            display: 'flex', gap: '12px', alignItems: 'flex-start', padding: '12px 16px',
                            background: completed ? 'rgba(16,185,129,0.02)' : 'rgba(255,255,255,0.01)',
                            border: completed ? '1px solid rgba(16,185,129,0.2)' : '1px solid var(--border-glass)',
                            borderRadius: '10px', cursor: 'pointer', transition: 'var(--transition-smooth)'
                          }}
                        >
                          <div style={{ color: completed ? 'var(--success)' : 'var(--text-muted)', marginTop: '2px' }}>
                            {completed ? <CheckSquare size={18} /> : <Square size={18} />}
                          </div>
                          <div>
                            <p style={{
                              fontSize: '0.88rem', fontWeight: '600', color: completed ? 'var(--text-muted)' : '#fff',
                              textDecoration: completed ? 'line-through' : 'none'
                            }}>{action.name}</p>
                            {action.tips && (
                              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                                <Sparkles size={10} className="text-cyan" /> {action.tips}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      ) : (
        <div className="glass-card" style={{ textAlign: 'center', padding: '60px 20px' }}>
          <Milestone size={40} className="text-cyan" style={{ marginBottom: '15px' }} />
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '8px' }}>Generate Career Roadmap</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '24px', maxWidth: '400px', margin: '0 auto 20px auto' }}>
            We will call the AI matching engine to map out a personalized 0-24 month curriculum for {selectedCareer}.
          </p>
          <button className="btn btn-primary" onClick={handleGenerate}>
            Generate Blueprint
          </button>
        </div>
      )}

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
