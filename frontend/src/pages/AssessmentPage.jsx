import React from 'react';
import { ClipboardList, BrainCircuit, Target, GraduationCap, ArrowLeft, ArrowRight, Loader2, Languages, Award, BookOpen } from 'lucide-react';

export default function AssessmentPage({ profile, updateProfile, onSubmitAssessment, isLoading }) {
  const [step, setStep] = React.useState(1);

  // Personality states
  const [mbti, setMbti] = React.useState(profile?.mbti_personality || 'INTJ');
  const [workPref, setWorkPref] = React.useState(profile?.academic_background?.work_preference || 'Remote');
  const [personalityAnswers, setPersonalityAnswers] = React.useState({
    social: 'recharge_alone', 
    planning: 'structured',  
    focus: 'big_picture',     
    decisions: 'logic'       
  });

  // Skills input states
  const [skillsList, setSkillsList] = React.useState(profile?.skills || ['Python', 'Problem Solving']);
  const [newSkill, setNewSkill] = React.useState('');
  
  // Languages (Programming + Spoken)
  const [languagesList, setLanguagesList] = React.useState(profile?.languages || ['English', 'Python', 'C++']);
  const [newLanguage, setNewLanguage] = React.useState('');

  // Interests input states
  const [interestsList, setInterestsList] = React.useState(profile?.interests || ['Artificial Intelligence', 'Data Science']);
  const [newInterest, setNewInterest] = React.useState('');

  // Academics & CGPA / SPI
  const [education, setEducation] = React.useState(profile?.academic_background?.education || 'Bachelors');
  const [major, setMajor] = React.useState(profile?.academic_background?.major || 'Computer Science');
  const [cgpaSpi, setCgpaSpi] = React.useState(profile?.academic_background?.cgpa_spi || '8.8 / 10.0');
  const [grades, setGrades] = React.useState(profile?.academic_background?.grades || 'Grade A+');
  const [achievements, setAchievements] = React.useState(profile?.academic_background?.achievements || 'Hackathon Winner, Dean\'s List');

  // Pre-defined suggestions
  const skillSuggestions = ['Python', 'SQL', 'React.js', 'Node.js', 'Machine Learning', 'Figma', 'System Design', 'Project Management', 'Data Analysis', 'Git', 'Agile Methodologies', 'Cloud Computing'];
  const languageSuggestions = ['English', 'Hindi', 'Spanish', 'Python', 'C++', 'Java', 'JavaScript', 'Go', 'Rust', 'French', 'German'];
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

  const addLanguage = (lang) => {
    const trimmed = lang.trim();
    if (trimmed && !languagesList.includes(trimmed)) {
      setLanguagesList([...languagesList, trimmed]);
    }
    setNewLanguage('');
  };

  const removeLanguage = (langToRemove) => {
    setLanguagesList(languagesList.filter(l => l !== langToRemove));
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
      languages: languagesList,
      interests: interestsList,
      academic_background: {
        education,
        major,
        cgpa_spi: cgpaSpi,
        grades,
        achievements,
        work_preference: workPref
      }
    };
    
    onSubmitAssessment(payload);
  };

  const progressPercent = ((step - 1) / 3) * 100;

  return (
    <div className="fade-in" style={{ width: '100%', maxWidth: '850px', margin: '0 auto' }}>
      
      {/* Header Info */}
      <div style={{ marginBottom: '35px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: '800' }}>
          Career DNA <span className="gradient-text">AI Assessment</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '8px', fontSize: '0.95rem' }}>
          Complete your profile details. Gemini AI will calculate your CGPA/SPI potential, skills match, and career roadmap.
        </p>
      </div>

      {/* Progress Bar & Stepper */}
      <div style={{ marginBottom: '30px', background: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '0.85rem', fontWeight: '600' }}>
          <span style={{ color: step === 1 ? 'var(--primary)' : 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <BrainCircuit size={16} /> 1. Personality & Work Style
          </span>
          <span style={{ color: step === 2 ? 'var(--primary)' : 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <GraduationCap size={16} /> 2. CGPA/SPI & Academics
          </span>
          <span style={{ color: step === 3 ? 'var(--primary)' : 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Languages size={16} /> 3. Languages & Skills
          </span>
          <span style={{ color: step === 4 ? 'var(--primary)' : 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Target size={16} /> 4. Passions & Goals
          </span>
        </div>

        <div style={{ width: '100%', height: '8px', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '100px', overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${((step) / 4) * 100}%`, background: 'var(--gradient-primary)', transition: 'width 0.4s ease' }} />
        </div>
      </div>

      {/* Form Container */}
      <div className="glass-card" style={{ padding: '32px' }}>
        
        {/* STEP 1: PERSONALITY */}
        {step === 1 && (
          <div className="fade-in">
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <BrainCircuit className="gradient-text" /> Work Preference & Personality
            </h3>

            <div style={{ display: 'grid', gap: '20px' }}>
              <div>
                <label className="input-label">How do you recharge after intensive work?</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '8px' }}>
                  <button
                    type="button"
                    onClick={() => setPersonalityAnswers({...personalityAnswers, social: 'recharge_alone'})}
                    style={{
                      padding: '14px',
                      borderRadius: '10px',
                      border: personalityAnswers.social === 'recharge_alone' ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                      background: personalityAnswers.social === 'recharge_alone' ? 'rgba(109, 93, 252, 0.1)' : 'rgba(255,255,255,0.02)',
                      color: 'var(--text-primary)',
                      fontWeight: '600',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    Quiet solitude & deep focus (Introverted - I)
                  </button>

                  <button
                    type="button"
                    onClick={() => setPersonalityAnswers({...personalityAnswers, social: 'recharge_social'})}
                    style={{
                      padding: '14px',
                      borderRadius: '10px',
                      border: personalityAnswers.social === 'recharge_social' ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                      background: personalityAnswers.social === 'recharge_social' ? 'rgba(109, 93, 252, 0.1)' : 'rgba(255,255,255,0.02)',
                      color: 'var(--text-primary)',
                      fontWeight: '600',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    Collaborating & brainstorming with others (Extraverted - E)
                  </button>
                </div>
              </div>

              <div>
                <label className="input-label">How do you prefer to make critical decisions?</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '8px' }}>
                  <button
                    type="button"
                    onClick={() => setPersonalityAnswers({...personalityAnswers, decisions: 'logic'})}
                    style={{
                      padding: '14px',
                      borderRadius: '10px',
                      border: personalityAnswers.decisions === 'logic' ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                      background: personalityAnswers.decisions === 'logic' ? 'rgba(109, 93, 252, 0.1)' : 'rgba(255,255,255,0.02)',
                      color: 'var(--text-primary)',
                      fontWeight: '600',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    Objective logic, metrics & data (Thinking - T)
                  </button>

                  <button
                    type="button"
                    onClick={() => setPersonalityAnswers({...personalityAnswers, decisions: 'feelings'})}
                    style={{
                      padding: '14px',
                      borderRadius: '10px',
                      border: personalityAnswers.decisions === 'feelings' ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                      background: personalityAnswers.decisions === 'feelings' ? 'rgba(109, 93, 252, 0.1)' : 'rgba(255,255,255,0.02)',
                      color: 'var(--text-primary)',
                      fontWeight: '600',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                  >
                    Human impact, values & empathy (Feeling - F)
                  </button>
                </div>
              </div>

              <div>
                <label className="input-label">Work Environment Preference</label>
                <select 
                  className="input-field" 
                  value={workPref} 
                  onChange={(e) => setWorkPref(e.target.value)}
                  style={{ marginTop: '8px' }}
                >
                  <option value="Remote">100% Remote / Anywhere</option>
                  <option value="Hybrid">Hybrid (2-3 days office)</option>
                  <option value="Onsite">On-Site / Corporate HQ</option>
                </select>
              </div>

              <div style={{ background: 'rgba(109, 93, 252, 0.08)', border: '1px dashed var(--primary)', padding: '14px 18px', borderRadius: '10px', marginTop: '10px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '600' }}>
                  Calculated Personality Type: <strong>{computeMBTI()}</strong>
                </span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: CGPA / SPI & ACADEMICS */}
        {step === 2 && (
          <div className="fade-in">
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <GraduationCap className="gradient-text" /> Academic Details, CGPA & SPI Score
            </h3>

            <div style={{ display: 'grid', gap: '18px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label className="input-label">Current Education Level</label>
                  <select className="input-field" value={education} onChange={(e) => setEducation(e.target.value)}>
                    <option value="High School">High School / Secondary</option>
                    <option value="Diploma">Diploma / Associate Degree</option>
                    <option value="Bachelors">Bachelor's Degree (B.Tech, B.S., B.C.A.)</option>
                    <option value="Masters">Master's Degree (M.Tech, M.S., M.C.A., MBA)</option>
                    <option value="Doctorate">Doctorate / Ph.D.</option>
                  </select>
                </div>

                <div>
                  <label className="input-label">Field of Study / Major</label>
                  <input 
                    type="text" 
                    className="input-field" 
                    placeholder="e.g. Computer Science, Information Tech, Business" 
                    value={major} 
                    onChange={(e) => setMajor(e.target.value)} 
                  />
                </div>
              </div>

              {/* Dynamic CGPA / SPI Field */}
              <div style={{ background: 'rgba(109, 93, 252, 0.06)', border: '1px solid rgba(109, 93, 252, 0.2)', padding: '16px', borderRadius: '12px' }}>
                <label className="input-label" style={{ color: 'var(--primary)', fontWeight: '700' }}>
                  CGPA / SPI / Grade Percentage *
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '14px', marginTop: '8px' }}>
                  <input 
                    type="text" 
                    className="input-field" 
                    placeholder="e.g. 8.8 / 10.0 CGPA or 9.2 SPI or 85%" 
                    value={cgpaSpi} 
                    onChange={(e) => setCgpaSpi(e.target.value)} 
                    required
                  />
                  <input 
                    type="text" 
                    className="input-field" 
                    placeholder="Overall Grade (A+, Distinction)" 
                    value={grades} 
                    onChange={(e) => setGrades(e.target.value)} 
                  />
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
                  Gemini AI will evaluate your academic score against market benchmarks for competitive technical roles.
                </p>
              </div>

              <div>
                <label className="input-label">Academic Honors, Hackathons & Achievements</label>
                <textarea 
                  className="input-field" 
                  rows="3" 
                  placeholder="e.g. 1st place in Smart India Hackathon, Published IEEE paper on AI, Class Representative..." 
                  value={achievements} 
                  onChange={(e) => setAchievements(e.target.value)} 
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: LANGUAGES & SKILLS */}
        {step === 3 && (
          <div className="fade-in">
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Languages className="gradient-text" /> Spoken & Programming Languages & Technical Skills
            </h3>

            {/* Languages Section */}
            <div style={{ marginBottom: '24px' }}>
              <label className="input-label">Languages Known (Programming & Spoken)</label>
              <div style={{ display: 'flex', gap: '10px', marginTop: '8px', marginBottom: '10px' }}>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="Add a language (e.g. Python, English, C++, Hindi, Spanish)..." 
                  value={newLanguage}
                  onChange={(e) => setNewLanguage(e.target.value)}
                  onKeyDown={(e) => { if(e.key === 'Enter') { e.preventDefault(); addLanguage(newLanguage); } }}
                />
                <button type="button" className="btn btn-secondary" onClick={() => addLanguage(newLanguage)}>
                  Add
                </button>
              </div>

              {/* Suggestions */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
                {languageSuggestions.map(lang => (
                  <button 
                    key={lang} 
                    type="button" 
                    onClick={() => addLanguage(lang)}
                    style={{ fontSize: '0.75rem', padding: '4px 10px', borderRadius: '100px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'var(--text-secondary)', cursor: 'pointer' }}
                  >
                    + {lang}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {languagesList.map(lang => (
                  <span key={lang} className="badge badge-primary" style={{ padding: '6px 14px', fontSize: '0.85rem' }}>
                    {lang}
                    <button type="button" onClick={() => removeLanguage(lang)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', marginLeft: '6px' }}>×</button>
                  </span>
                ))}
              </div>
            </div>

            {/* Technical Skills Section */}
            <div>
              <label className="input-label">Technical Skills & Tools</label>
              <div style={{ display: 'flex', gap: '10px', marginTop: '8px', marginBottom: '10px' }}>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="Add a skill (e.g. PyTorch, React, SQL, Machine Learning)..." 
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={(e) => { if(e.key === 'Enter') { e.preventDefault(); addSkill(newSkill); } }}
                />
                <button type="button" className="btn btn-secondary" onClick={() => addSkill(newSkill)}>
                  Add
                </button>
              </div>

              {/* Suggestions */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
                {skillSuggestions.map(skill => (
                  <button 
                    key={skill} 
                    type="button" 
                    onClick={() => addSkill(skill)}
                    style={{ fontSize: '0.75rem', padding: '4px 10px', borderRadius: '100px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'var(--text-secondary)', cursor: 'pointer' }}
                  >
                    + {skill}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {skillsList.map(skill => (
                  <span key={skill} className="badge badge-primary" style={{ padding: '6px 14px', fontSize: '0.85rem' }}>
                    {skill}
                    <button type="button" onClick={() => removeSkill(skill)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', marginLeft: '6px' }}>×</button>
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: PASSIONS & GOALS */}
        {step === 4 && (
          <div className="fade-in">
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Target className="gradient-text" /> Passions & Industry Interests
            </h3>

            <div>
              <label className="input-label">What domains or industries excite you?</label>
              <div style={{ display: 'flex', gap: '10px', marginTop: '8px', marginBottom: '10px' }}>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="Add interest (e.g. Artificial Intelligence, Web3, Fintech)..." 
                  value={newInterest}
                  onChange={(e) => setNewInterest(e.target.value)}
                  onKeyDown={(e) => { if(e.key === 'Enter') { e.preventDefault(); addInterest(newInterest); } }}
                />
                <button type="button" className="btn btn-secondary" onClick={() => addInterest(newInterest)}>
                  Add
                </button>
              </div>

              {/* Suggestions */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
                {interestSuggestions.map(interest => (
                  <button 
                    key={interest} 
                    type="button" 
                    onClick={() => addInterest(interest)}
                    style={{ fontSize: '0.75rem', padding: '4px 10px', borderRadius: '100px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'var(--text-secondary)', cursor: 'pointer' }}
                  >
                    + {interest}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
                {interestsList.map(interest => (
                  <span key={interest} className="badge badge-primary" style={{ padding: '6px 14px', fontSize: '0.85rem' }}>
                    {interest}
                    <button type="button" onClick={() => removeInterest(interest)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', marginLeft: '6px' }}>×</button>
                  </span>
                ))}
              </div>

              <div style={{ background: 'rgba(109, 93, 252, 0.08)', border: '1px solid rgba(109, 93, 252, 0.2)', padding: '18px', borderRadius: '12px' }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '6px' }}>
                  🚀 Ready for AI Career Matching
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0 }}>
                  Clicking "Analyze & Match Careers" will trigger Gemini AI to evaluate your CGPA ({cgpaSpi}), languages ({languagesList.length}), skills, and MBTI ({mbti}) to build your personalized career portfolio.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Buttons Nav */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '35px', paddingTop: '20px', borderTop: '1px solid var(--border-color)' }}>
          {step > 1 ? (
            <button type="button" className="btn btn-secondary" onClick={() => setStep(step - 1)}>
              <ArrowLeft size={16} /> Back
            </button>
          ) : <div />}

          {step < 4 ? (
            <button type="button" className="btn btn-primary" onClick={() => setStep(step + 1)}>
              Next Step <ArrowRight size={16} />
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={handleSubmit} disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 size={16} className="spin" /> Gemini AI Matching...
                </>
              ) : (
                <>
                  Analyze & Match Careers <BrainCircuit size={16} />
                </>
              )}
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
