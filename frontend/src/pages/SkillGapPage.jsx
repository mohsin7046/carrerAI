import React from 'react';
import { ShieldCheck, BarChart3, AlertCircle, CheckCircle, BookOpen, Route, Loader } from 'lucide-react';

export default function SkillGapPage({ profile, matches, onGetSkillGap }) {
  const [selectedCareer, setSelectedCareer] = React.useState(matches && matches.length > 0 ? matches[0].career_name : '');
  const [gapData, setGapData] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (matches && matches.length > 0 && !selectedCareer) {
      setSelectedCareer(matches[0].career_name);
    }
  }, [matches]);

  React.useEffect(() => {
    if (selectedCareer) {
      fetchGapDetails(selectedCareer);
    }
  }, [selectedCareer]);

  const fetchGapDetails = async (careerName) => {
    setLoading(true);
    try {
      const data = await onGetSkillGap(careerName);
      setGapData(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  // Simple radar chart renderer using native SVG
  const renderSVGRadar = () => {
    if (!gapData) return null;
    
    // We'll create a 5-axis chart
    const axes = ['Programming', 'Databases', 'System Design', 'Soft Skills', 'Deployment'];
    // Scores for each axis (0 to 100)
    // User vs Career Required
    const requiredScores = [100, 90, 80, 90, 80];
    
    // Dynamically calculate user scores based on actual matching skills ratio
    const userMatchRatio = gapData.gap_score / 100;
    const userScores = [
      Math.max(40, Math.round(100 * userMatchRatio)),
      Math.max(30, Math.round(90 * userMatchRatio)),
      Math.max(30, Math.round(80 * userMatchRatio)),
      Math.max(50, Math.round(90 * userMatchRatio)),
      Math.max(20, Math.round(80 * userMatchRatio))
    ];

    const width = 250;
    const height = 250;
    const cx = width / 2;
    const cy = height / 2;
    const maxRadius = 90;

    // Convert polar coordinates to Cartesian
    const getCoordinates = (index, total, value) => {
      const angle = (2 * Math.PI * index) / total - Math.PI / 2;
      const radius = (value / 100) * maxRadius;
      const x = cx + radius * Math.cos(angle);
      const y = cy + radius * Math.sin(angle);
      return { x, y };
    };

    // Build grid concentric polygons
    const grids = [20, 40, 60, 80, 100];
    const totalAxes = axes.length;

    // Build points for user and required polygons
    const userPoints = [];
    const requiredPoints = [];

    for (let i = 0; i < totalAxes; i++) {
      const uCoord = getCoordinates(i, totalAxes, userScores[i]);
      const rCoord = getCoordinates(i, totalAxes, requiredScores[i]);
      userPoints.push(`${uCoord.x},${uCoord.y}`);
      requiredPoints.push(`${rCoord.x},${rCoord.y}`);
    }

    return (
      <svg width="100%" height="250" viewBox={`0 0 ${width} ${height}`} style={{ overflow: 'visible' }}>
        {/* Concentric helper grids */}
        {grids.map((gridVal, gIdx) => {
          const points = [];
          for (let i = 0; i < totalAxes; i++) {
            const coord = getCoordinates(i, totalAxes, gridVal);
            points.push(`${coord.x},${coord.y}`);
          }
          return (
            <polygon 
              key={gIdx} 
              points={points.join(' ')} 
              fill="none" 
              stroke="rgba(255,255,255,0.05)" 
              strokeWidth="1" 
            />
          );
        })}

        {/* Axis lines */}
        {axes.map((axis, i) => {
          const coord = getCoordinates(i, totalAxes, 100);
          return (
            <g key={i}>
              <line 
                x1={cx} 
                y1={cy} 
                x2={coord.x} 
                y2={coord.y} 
                stroke="rgba(255,255,255,0.08)" 
                strokeWidth="1" 
              />
              <text 
                x={coord.x + (coord.x > cx ? 8 : -8)} 
                y={coord.y + (coord.y > cy ? 8 : -8)}
                textAnchor={coord.x > cx ? 'start' : coord.x < cx ? 'end' : 'middle'}
                fill="var(--text-muted)"
                fontSize="9"
                fontWeight="600"
              >
                {axis}
              </text>
            </g>
          );
        })}

        {/* Required skills polygon */}
        <polygon 
          points={requiredPoints.join(' ')} 
          fill="rgba(6, 182, 212, 0.05)" 
          stroke="var(--cyan)" 
          strokeWidth="1.5" 
          strokeDasharray="3 3"
        />

        {/* User skills polygon */}
        <polygon 
          points={userPoints.join(' ')} 
          fill="rgba(109, 93, 252, 0.25)" 
          stroke="var(--primary)" 
          strokeWidth="2" 
        />

        {/* User data points */}
        {userScores.map((scoreVal, i) => {
          const coord = getCoordinates(i, totalAxes, scoreVal);
          return <circle key={i} cx={coord.x} cy={coord.y} r="3" fill="var(--primary)" />;
        })}
      </svg>
    );
  };

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      {/* Header & Target selector */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '800' }}>
            Skill Gap <span className="gradient-text">Analysis</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>
            Compare your profile skills against target career requirements.
          </p>
        </div>

        {/* Career Select Dropdown */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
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
      ) : gapData ? (
        <div className="grid-3" style={{ alignItems: 'start' }}>
          
          {/* Radar Chart Panel */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '380px' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: '800', marginBottom: '20px', alignSelf: 'flex-start' }}>Skill Matrix Mapping</h4>
            <div style={{ width: '100%', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {renderSVGRadar()}
            </div>
            {/* Legend */}
            <div style={{ display: 'flex', gap: '16px', fontSize: '0.75rem', marginTop: '15px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '10px', height: '10px', background: 'var(--primary)', borderRadius: '2px' }} />
                <span style={{ color: 'var(--text-secondary)' }}>Your Profile</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '10px', height: '10px', border: '1px dashed var(--cyan)', borderRadius: '2px' }} />
                <span style={{ color: 'var(--text-secondary)' }}>Target Profile</span>
              </div>
            </div>
          </div>

          {/* Overlap Details List */}
          <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '24px' }} className="col-span-2">
            
            {/* Score banner */}
            <div className="glass-card" style={{
              background: 'linear-gradient(90deg, rgba(79, 70, 229, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '24px'
            }}>
              <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '800' }}>AI Skill Compatibility</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '4px' }}>
                  You match {gapData.current_skills.length} of {gapData.required_skills.length} required skill assets.
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--cyan)' }}>{gapData.gap_score}%</span>
                <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginTop: '-4px' }}>Skills Overlap</span>
              </div>
            </div>

            {/* Overlap detail tags */}
            <div className="glass-card">
              <div className="grid-2">
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '15px' }} className="text-success">
                    <CheckCircle size={16} /> Skills You Have ({gapData.current_skills.length})
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {gapData.current_skills.length === 0 ? (
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>No overlapping skills found.</span>
                    ) : (
                      gapData.current_skills.map((s, idx) => (
                        <span key={idx} style={{ padding: '4px 10px', background: 'rgba(16,185,129,0.08)', border: '1px solid var(--success)', borderRadius: '6px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{s}</span>
                      ))
                    )}
                  </div>
                </div>

                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '15px' }} className="text-cyan">
                    <AlertCircle size={16} /> Skills to Develop ({gapData.missing_skills.length})
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {gapData.missing_skills.length === 0 ? (
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>You have no missing skills! Ready for target role.</span>
                    ) : (
                      gapData.missing_skills.map((s, idx) => (
                        <span key={idx} style={{ padding: '4px 10px', background: 'rgba(6,182,212,0.08)', border: '1px solid var(--cyan)', borderRadius: '6px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{s}</span>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Learning Engine recommendations */}
            {gapData.recommendations && (
              <div className="glass-card">
                <h3 style={{ fontSize: '1.1rem', fontWeight: '800', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <BookOpen size={18} className="text-cyan" /> Suggested Training & Projects
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {gapData.recommendations.courses.map((course, idx) => (
                    <div 
                      key={idx} 
                      style={{
                        display: 'flex', justifyStyle: 'space-between', justifyContent: 'space-between',
                        alignItems: 'center', padding: '12px 16px', background: 'rgba(255,255,255,0.02)',
                        border: '1px solid var(--border-glass)', borderRadius: '10px', fontSize: '0.85rem'
                      }}
                      className="grid-2"
                    >
                      <div>
                        <span style={{ color: 'var(--cyan)', fontWeight: 'bold' }}>{course.skill} Target:</span>
                        <p style={{ fontWeight: '700', marginTop: '2px', color: '#fff' }}>{course.course_title}</p>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Provider: {course.provider} | Duration: {course.duration}</span>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{
                          background: 'rgba(109, 93, 252, 0.1)',
                          color: 'var(--primary)',
                          fontWeight: 'bold',
                          padding: '4px 10px',
                          borderRadius: '100px',
                          fontSize: '0.75rem'
                        }}>
                          {course.relevance} Relevance
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>
      ) : (
        <div className="glass-card" style={{ textAlign: 'center', padding: '50px 20px' }}>
          <p style={{ color: 'var(--text-muted)' }}>Complete your Career Assessment to analyze skill gaps.</p>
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
