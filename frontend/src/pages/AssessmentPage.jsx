import React from 'react';
import { ClipboardList, BrainCircuit, Target, GraduationCap, ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';

export default function AssessmentPage({ profile, updateProfile, onSubmitAssessment, isLoading }) {
  const [step, setStep] = React.useState(1);

  // Personality states
  const [mbti, setMbti] = React.useState(profile.mbti_personality || 'INTJ');
  const [workPref, setWorkPref] = React.useState('remote');
  const [personalityAnswers, setPersonalityAnswers] = React.useState({
    social: 'recharge_alone', // recharge_alone vs recharge_social
    planning: 'structured',  // structured vs flexible
    focus: 'big_picture',     // details vs big_picture
    decisions: 'logic'       // logic vs feelings
  });

  // Skills input states
  const [skillsList, setSkillsList] = React.useState(profile.skills || []);
  const [newSkill, setNewSkill] = React.useState('');
  
  // Interests input states
  const [interestsList, setInterestsList] = React.useState(profile.interests || []);
  const [newInterest, setNewInterest] = React.useState('');

  // Academics
  const [education, setEducation] = React.useState(profile.academic_background?.education || 'Bachelors');
  const [major, setMajor] = React.useState(profile.academic_background?.major || '');
  const [grades, setGrades] = React.useState(profile.academic_background?.grades || '');
  const [achievements, setAchievements] = React.useState(profile.academic_background?.achievements || '');

  // Pre-defined suggestions
  const skillSuggestions = ['Python', 'SQL', 'React.js', 'Node.js', 'Machine Learning', 'Figma', 'System Design', 'Project Management', 'Data Analysis', 'Git', 'Agile Methodologies', 'Cloud Computing'];
  const interestSuggestions = ['Artificial Intelligence', 'User Experience', 'Web Development', 'Business Strategy', 'Financial Markets', 'Game Design', 'Network Security', 'Creative Writing', 'Data Visualization'];

  const addSkill = (skill) => {
    const trimmed = skill.trim();
    if (trimmed && !skillsList.includes(trimmed)) {
      setSkillsList([...skillsList, trimmed]);
    }
    setNewSkill('');
  };

  const removeSkill = (skillToRemove) => {
    setSkillsList(skillsList.filter(s => s !== skillToRemove));
  };

  const addInterest = (interest) => {
    const trimmed = interest.trim();
    if (trimmed && !interestsList.includes(trimmed)) {
      setInterestsList([...interestsList, trimmed]);
    }
    setNewInterest('');
  };

  const removeInterest = (interestToRemove) => {
    setInterestsList(interestsList.filter(i => i !== interestToRemove));
  };

  // Derive MBTI based on personality selections
  const computeMBTI = () => {
    const E_I = personalityAnswers.social === 'recharge_social' ? 'E' : 'I';
    const S_N = personalityAnswers.focus === 'details' ? 'S' : 'N';
    const T_F = personalityAnswers.decisions === 'logic' ? 'T' : 'F';
    const J_P = personalityAnswers.planning === 'structured' ? 'J' : 'P';
    return `${E_I}${S_N}${T_F}${J_P}`;
  };

  React.useEffect(() => {
    setMbti(computeMBTI());
  }, [personalityAnswers]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const finalMBTI = computeMBTI();
    const payload = {
      mbti_personality: finalMBTI,
      skills: skillsList,
      interests: interestsList,
      academic_background: {
        education,
        major,
        grades,
        achievements,
        work_preference: workPref
      }
    };
    
    onSubmitAssessment(payload);
  };

  const progressPercent = ((step - 1) / 3) * 100;

  return (
    <div className="fade-in" style={{ width: '100%', maxWidth: '800px', margin: '0 auto' }}>
      
      {/* Header Info */}
      <div style={{ marginBottom: '35px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: '800' }}>
          Career DNA <span className="gradient-text">AI Assessment</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', marginTop: '6px' }}>
          Analyze personality types, skills, and academic profile.
        </p>
      </div>

      {/* Steps Progress Indicator */}
      <div className="glass-card" style={{ padding: '16px 24px', borderRadius: '16px', marginBottom: '30px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Step {step} of 4</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--cyan)', fontWeight: 'bold' }}>{Math.round(progressPercent)}% Completed</span>
        </div>
        <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden' }}>
          <div style={{ width: `${progressPercent + 25}%`, height: '100%', background: 'linear-gradient(90deg, var(--primary) 0%, var(--cyan) 100%)', transition: 'width 0.3s ease' }} />
        </div>
      </div>

      {/* Main Multi-Step Form */}
      <div className="glass-card" style={{ padding: '40px 30px' }}>
        {step === 1 && (
          <div className="fade-in">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.4rem', fontWeight: '700', marginBottom: '25px' }}>
              <BrainCircuit className="text-cyan" /> 1. Personality & Behavior Profile
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Q1 */}
              <div>
                <p style={{ fontSize: '0.95rem', fontWeight: '600', marginBottom: '12px' }}>How do you typically recharge your energy?</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <button 
                    type="button"
                    onClick={() => setPersonalityAnswers({ ...personalityAnswers, social: 'recharge_alone' })}
                    style={{
                      padding: '16px', borderRadius: '10px', background: personalityAnswers.social === 'recharge_alone' ? 'rgba(109, 93, 252, 0.15)' : 'rgba(255,255,255,0.02)',
                      border: personalityAnswers.social === 'recharge_alone' ? '1px solid var(--primary)' : '1px solid var(--border-glass)',
                      color: '#fff', cursor: 'pointer', textAlign: 'left', transition: 'var(--transition-smooth)'
                    }}
                  >
                    <span style={{ display: 'block', fontWeight: 'bold', fontSize: '0.9rem' }}>Introversion (I)</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>By spending time alone with deep ideas.</span>
                  </button>
                  <button 
                    type="button"
                    onClick={() => setPersonalityAnswers({ ...personalityAnswers, social: 'recharge_social' })}
                    style={{
                      padding: '16px', borderRadius: '10px', background: personalityAnswers.social === 'recharge_social' ? 'rgba(109, 93, 252, 0.15)' : 'rgba(255,255,255,0.02)',
                      border: personalityAnswers.social === 'recharge_social' ? '1px solid var(--primary)' : '1px solid var(--border-glass)',
                      color: '#fff', cursor: 'pointer', textAlign: 'left', transition: 'var(--transition-smooth)'
                    }}
                  >
                    <span style={{ display: 'block', fontWeight: 'bold', fontSize: '0.9rem' }}>Extraversion (E)</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>By networking and communicating with others.</span>
                  </button>
                </div>
              </div>

              {/* Q2 */}
              <div>
                <p style={{ fontSize: '0.95rem', fontWeight: '600', marginBottom: '12px' }}>Which style of decision making describes you better?</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <button 
                    type="button"
                    onClick={() => setPersonalityAnswers({ ...personalityAnswers, decisions: 'logic' })}
                    style={{
                      padding: '16px', borderRadius: '10px', background: personalityAnswers.decisions === 'logic' ? 'rgba(109, 93, 252, 0.15)' : 'rgba(255,255,255,0.02)',
                      border: personalityAnswers.decisions === 'logic' ? '1px solid var(--primary)' : '1px solid var(--border-glass)',
                      color: '#fff', cursor: 'pointer', textAlign: 'left', transition: 'var(--transition-smooth)'
                    }}
                  >
                    <span style={{ display: 'block', fontWeight: 'bold', fontSize: '0.9rem' }}>Thinking (T)</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>Based on metrics, logic, and architecture.</span>
                  </button>
                  <button 
                    type="button"
                    onClick={() => setPersonalityAnswers({ ...personalityAnswers, decisions: 'feelings' })}
                    style={{
                      padding: '16px', borderRadius: '10px', background: personalityAnswers.decisions === 'feelings' ? 'rgba(109, 93, 252, 0.15)' : 'rgba(255,255,255,0.02)',
                      border: personalityAnswers.decisions === 'feelings' ? '1px solid var(--primary)' : '1px solid var(--border-glass)',
                      color: '#fff', cursor: 'pointer', textAlign: 'left', transition: 'var(--transition-smooth)'
                    }}
                  >
                    <span style={{ display: 'block', fontWeight: 'bold', fontSize: '0.9rem' }}>Feeling (F)</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>Based on empathy, user goals, and ethics.</span>
                  </button>
                </div>
              </div>

              {/* Q3 */}
              <div>
                <p style={{ fontSize: '0.95rem', fontWeight: '600', marginBottom: '12px' }}>How do you organize your work schedule?</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <button 
                    type="button"
                    onClick={() => setPersonalityAnswers({ ...personalityAnswers, planning: 'structured' })}
                    style={{
                      padding: '16px', borderRadius: '10px', background: personalityAnswers.planning === 'structured' ? 'rgba(109, 93, 252, 0.15)' : 'rgba(255,255,255,0.02)',
                      border: personalityAnswers.planning === 'structured' ? '1px solid var(--primary)' : '1px solid var(--border-glass)',
                      color: '#fff', cursor: 'pointer', textAlign: 'left', transition: 'var(--transition-smooth)'
                    }}
                  >
                    <span style={{ display: 'block', fontWeight: 'bold', fontSize: '0.9rem' }}>Judging (J)</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>Highly structured timelines and sprint boards.</span>
                  </button>
                  <button 
                    type="button"
                    onClick={() => setPersonalityAnswers({ ...personalityAnswers, planning: 'flexible' })}
                    style={{
                      padding: '16px', borderRadius: '10px', background: personalityAnswers.planning === 'flexible' ? 'rgba(109, 93, 252, 0.15)' : 'rgba(255,255,255,0.02)',
                      border: personalityAnswers.planning === 'flexible' ? '1px solid var(--primary)' : '1px solid var(--border-glass)',
                      color: '#fff', cursor: 'pointer', textAlign: 'left', transition: 'var(--transition-smooth)'
                    }}
                  >
                    <span style={{ display: 'block', fontWeight: 'bold', fontSize: '0.9rem' }}>Perceiving (P)</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>Flexible exploration and ad-hoc problem solving.</span>
                  </button>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '40px' }}>
              <button className="btn btn-primary" onClick={() => setStep(2)}>
                Next Step <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Skills */}
        {step === 2 && (
          <div className="fade-in">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.4rem', fontWeight: '700', marginBottom: '25px' }}>
              <ClipboardList className="text-cyan" /> 2. Skills Inventory
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '20px' }}>Add technical languages, developer libraries, design tools, or management skills.</p>
            
            {/* Input Tag Area */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
              <input 
                type="text" 
                className="form-input" 
                value={newSkill} 
                onChange={(e) => setNewSkill(e.target.value)} 
                placeholder="e.g. Node.js"
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addSkill(newSkill); } }}
              />
              <button type="button" className="btn btn-secondary" onClick={() => addSkill(newSkill)}>Add</button>
            </div>

            {/* Suggestions */}
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px' }}>Popular Skills:</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
              {skillSuggestions.map(s => (
                <button
                  key={s}
                  type="button"
                  onClick={() => addSkill(s)}
                  disabled={skillsList.includes(s)}
                  style={{
                    background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-glass)', borderRadius: '6px',
                    padding: '4px 10px', color: skillsList.includes(s) ? 'var(--text-muted)' : '#fff',
                    fontSize: '0.8rem', cursor: skillsList.includes(s) ? 'default' : 'pointer'
                  }}
                >
                  + {s}
                </button>
              ))}
            </div>

            {/* Added Skills */}
            <p style={{ fontSize: '0.85rem', fontWeight: '600', marginBottom: '10px' }}>Your Selected Skills ({skillsList.length}):</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', minHeight: '60px', padding: '12px', background: 'rgba(0,0,0,0.15)', borderRadius: '8px', border: '1px solid var(--border-glass)' }}>
              {skillsList.length === 0 ? (
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>No skills added yet. Click suggestions above or type your own.</span>
              ) : (
                skillsList.map(s => (
                  <span key={s} style={{
                    display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 10px',
                    background: 'rgba(109, 93, 252, 0.15)', border: '1px solid var(--primary)', borderRadius: '6px', fontSize: '0.8rem'
                  }}>
                    {s}
                    <button type="button" onClick={() => removeSkill(s)} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.9rem' }}>&times;</button>
                  </span>
                ))
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px' }}>
              <button className="btn btn-secondary" onClick={() => setStep(1)}><ArrowLeft size={16} /> Back</button>
              <button className="btn btn-primary" onClick={() => setStep(3)}>Next Step <ArrowRight size={16} /></button>
            </div>
          </div>
        )}

        {/* Step 3: Interests */}
        {step === 3 && (
          <div className="fade-in">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.4rem', fontWeight: '700', marginBottom: '25px' }}>
              <Target className="text-cyan" /> 3. Passions & Interests
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '20px' }}>Add fields or topics you enjoy researching or practicing (e.g. AI, Crypto, UX).</p>
            
            {/* Input Tag Area */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
              <input 
                type="text" 
                className="form-input" 
                value={newInterest} 
                onChange={(e) => setNewInterest(e.target.value)} 
                placeholder="e.g. Artificial Intelligence"
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addInterest(newInterest); } }}
              />
              <button type="button" className="btn btn-secondary" onClick={() => addInterest(newInterest)}>Add</button>
            </div>

            {/* Suggestions */}
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px' }}>Popular Interests:</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
              {interestSuggestions.map(i => (
                <button
                  key={i}
                  type="button"
                  onClick={() => addInterest(i)}
                  disabled={interestsList.includes(i)}
                  style={{
                    background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-glass)', borderRadius: '6px',
                    padding: '4px 10px', color: interestsList.includes(i) ? 'var(--text-muted)' : '#fff',
                    fontSize: '0.8rem', cursor: interestsList.includes(i) ? 'default' : 'pointer'
                  }}
                >
                  + {i}
                </button>
              ))}
            </div>

            {/* Added Interests */}
            <p style={{ fontSize: '0.85rem', fontWeight: '600', marginBottom: '10px' }}>Your Selected Interests ({interestsList.length}):</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', minHeight: '60px', padding: '12px', background: 'rgba(0,0,0,0.15)', borderRadius: '8px', border: '1px solid var(--border-glass)' }}>
              {interestsList.length === 0 ? (
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>No interests added yet.</span>
              ) : (
                interestsList.map(i => (
                  <span key={i} style={{
                    display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 10px',
                    background: 'rgba(6, 182, 212, 0.15)', border: '1px solid var(--cyan)', borderRadius: '6px', fontSize: '0.8rem'
                  }}>
                    {i}
                    <button type="button" onClick={() => removeInterest(i)} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.9rem' }}>&times;</button>
                  </span>
                ))
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px' }}>
              <button className="btn btn-secondary" onClick={() => setStep(2)}><ArrowLeft size={16} /> Back</button>
              <button className="btn btn-primary" onClick={() => setStep(4)}>Next Step <ArrowRight size={16} /></button>
            </div>
          </div>
        )}

        {/* Step 4: Academic Background */}
        {step === 4 && (
          <div className="fade-in">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.4rem', fontWeight: '700', marginBottom: '25px' }}>
              <GraduationCap className="text-cyan" /> 4. Academic Evaluation
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px' }}>Highest Level of Education</label>
                <select className="form-input" value={education} onChange={(e) => setEducation(e.target.value)} style={{ appearance: 'none', background: 'var(--bg-deep)' }}>
                  <option value="High School">High School / Secondary</option>
                  <option value="Bachelors">Bachelor's Degree</option>
                  <option value="Masters">Master's Degree</option>
                  <option value="PHD">PHD / Doctorate</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px' }}>Major field of study / Specialization</label>
                <input type="text" className="form-input" value={major} onChange={(e) => setMajor(e.target.value)} placeholder="e.g. Computer Science / Business Management" />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px' }}>GPA or Grade Averages</label>
                  <input type="text" className="form-input" value={grades} onChange={(e) => setGrades(e.target.value)} placeholder="e.g. 3.8/4.0 or 85%" />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px' }}>Work Preference</label>
                  <select className="form-input" value={workPref} onChange={(e) => setWorkPref(e.target.value)} style={{ background: 'var(--bg-deep)' }}>
                    <option value="remote">Remote Work</option>
                    <option value="hybrid">Hybrid</option>
                    <option value="onsite">On-Site Office</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '6px' }}>Academic achievements, publications or awards</label>
                <textarea rows={3} className="form-input" value={achievements} onChange={(e) => setAchievements(e.target.value)} placeholder="e.g. Dean's List, Hackathon Winner, Python Certifications..." style={{ resize: 'none' }}></textarea>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px' }}>
              <button className="btn btn-secondary" onClick={() => setStep(3)}><ArrowLeft size={16} /> Back</button>
              <button 
                className="btn btn-primary" 
                onClick={handleSubmit} 
                disabled={isLoading}
                style={{ minWidth: '150px' }}
              >
                {isLoading ? (
                  <>
                    <Loader2 size={16} className="pulse-glow" style={{ animation: 'spin 1.5s linear infinite' }} /> Processing...
                  </>
                ) : (
                  'Analyze & Match'
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
