import os
import json
import logging
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)

# Configure Gemini
api_key = os.getenv("GEMINI_API_KEY", "")
if api_key:
    genai.configure(api_key=api_key)
    logger.info("Gemini API configured successfully.")
else:
    logger.warning("GEMINI_API_KEY not found in environment. Using fallback mock generators.")

def get_gemini_model():
    """Returns the Gemini model or None if not configured."""
    if not api_key:
        return None
    try:
        return genai.GenerativeModel('gemini-1.5-flash')
    except Exception as e:
        logger.error(f"Error configuring Gemini model: {e}")
        return None

def generate_career_matches(skills, interests, academic_background, languages=None, mbti=None):
    """
    Analyzes skills, interests, CGPA/SPI, languages, and academic background using Gemini
    to dynamically generate personalized top career matches.
    """
    model = get_gemini_model()
    if not model:
        return get_mock_career_matches(skills, interests, academic_background, languages, mbti)

    prompt = f"""
    You are an advanced AI Career Guidance & Assessment Engine.
    Analyze the user's detailed Profile:
    - Technical & Soft Skills: {json.dumps(skills)}
    - Programming & Spoken Languages: {json.dumps(languages or [])}
    - Passions & Interests: {json.dumps(interests)}
    - MBTI Personality: "{mbti or 'INTJ'}"
    - Academic Background: {json.dumps(academic_background)} 
      (Includes: Education level, Major, CGPA / SPI / Grades e.g. 8.5 CGPA / 9.0 SPI, Achievements & Awards, Work Preferences)

    Carefully evaluate their specific CGPA/SPI grade metrics, languages spoken/coded, and academic achievements.
    Suggest the top 6 modern and future careers that match their exact profile.

    Respond ONLY with a JSON list of objects matching this exact schema:
    [
        {{
            "career_name": "AI Systems Engineer",
            "match_percentage": 96,
            "salary_range": "$110,000 - $175,000",
            "demand_level": "Critical",
            "growth_potential": "+35% over next 5 years",
            "required_skills": ["Python", "PyTorch", "LLMs", "FastAPI"],
            "description": "Engineers and deploys scalable artificial intelligence agents and model pipelines.",
            "ai_explanation": "Your high CGPA/SPI score in Computer Science paired with proficiency in Python, C++, and interest in AI makes you an exceptional match for AI Systems Engineering."
        }}
    ]
    Do not include any markdown wrapper or explanation outside the raw JSON array.
    """
    try:
        response = model.generate_content(prompt)
        text = response.text.strip()
        if text.startswith("```json"):
            text = text[7:]
        if text.endswith("```"):
            text = text[:-3]
        return json.loads(text.strip())
    except Exception as e:
        logger.error(f"Gemini career matching failed: {e}. Falling back to dynamic mock data.")
        return get_mock_career_matches(skills, interests, academic_background, languages, mbti)

def generate_skill_gap_analysis(career_name, skills, languages, academic_background):
    """
    Uses Gemini to perform dynamic skill gap analysis comparing user's skills/languages/CGPA against target career.
    """
    model = get_gemini_model()
    if not model:
        return get_mock_skill_gap_analysis(career_name, skills, languages, academic_background)

    prompt = f"""
    Perform a rigorous AI Skill Gap & Academic Audit for the target career: '{career_name}'.
    User Profile:
    - Current Skills: {json.dumps(skills)}
    - Known Languages (Programming & Spoken): {json.dumps(languages or [])}
    - Academic Performance: {json.dumps(academic_background)}

    Calculate:
    1. List of skills/languages the user ALREADY HAS that are relevant to {career_name}.
    2. List of CRITICAL MISSING skills/languages required for industry readiness in {career_name}.
    3. Overall Skill Compatibility Score (0-100%) considering their CGPA/SPI and technical stack.
    4. Actionable Course & Project Recommendations to close the gap.

    Respond ONLY with a JSON object of this structure:
    {{
        "career_name": "{career_name}",
        "gap_score": 75,
        "current_skills": ["Python", "JavaScript", "Problem Solving"],
        "required_skills": ["Python", "PyTorch", "Docker", "System Design", "SQL"],
        "missing_skills": ["PyTorch", "Docker", "System Design"],
        "recommendations": {{
            "courses": [
                {{
                    "skill": "PyTorch",
                    "course_title": "Deep Learning & Neural Networks with PyTorch",
                    "provider": "Coursera / Stanford",
                    "duration": "6 weeks",
                    "relevance": "Critical"
                }}
            ],
            "certifications": ["Associate Cloud Developer", "Certified System Architect"],
            "projects": ["Build an open-source PyTorch API microservice"]
        }}
    }}
    Respond with raw JSON only.
    """
    try:
        response = model.generate_content(prompt)
        text = response.text.strip()
        if text.startswith("```json"):
            text = text[7:]
        if text.endswith("```"):
            text = text[:-3]
        return json.loads(text.strip())
    except Exception as e:
        logger.error(f"Gemini skill gap analysis failed: {e}. Falling back.")
        return get_mock_skill_gap_analysis(career_name, skills, languages, academic_background)

def generate_career_roadmap(career_name, skills, interests, academic_background, languages=None):
    """
    Generates a structured 0-24 month career roadmap customized to user's CGPA/SPI, skills, and languages.
    """
    model = get_gemini_model()
    if not model:
        return get_mock_roadmap(career_name)

    prompt = f"""
    Create a highly personalized, 0-24 month career roadmap for the role: '{career_name}'.
    User Profile Context:
    - Current Skills: {json.dumps(skills)}
    - Known Languages: {json.dumps(languages or [])}
    - Interests: {json.dumps(interests)}
    - Academic Background (CGPA/SPI/Education): {json.dumps(academic_background)}

    Divide into four clear chronological phases:
    1. Foundation (Months 0-6): Core concepts, building on their existing CGPA/SPI foundation.
    2. Intermediate (Months 6-12): Applied skills and hands-on projects.
    3. Advanced (Months 12-18): Complex microservices, cloud deployments, and certifications.
    4. Expert (Months 18-24): Industry portfolio, resume optimization, and interview prep.

    Respond ONLY with a valid JSON object matching this schema:
    {{
        "career_name": "{career_name}",
        "duration": "24 Months",
        "milestones": [
            {{
                "phase": "Foundation",
                "timeline": "Months 0-6",
                "title": "Establish Core Fundamentals",
                "objectives": ["Master foundational syntax", "Understand core algorithms"],
                "actions": [
                    {{
                        "name": "Complete foundational course",
                        "status": "pending",
                        "tips": "Practice coding challenges daily on HackerRank."
                    }}
                ]
            }}
        ]
    }}
    Respond with raw JSON only.
    """
    try:
        response = model.generate_content(prompt)
        text = response.text.strip()
        if text.startswith("```json"):
            text = text[7:]
        if text.endswith("```"):
            text = text[:-3]
        return json.loads(text.strip())
    except Exception as e:
        logger.error(f"Gemini roadmap generation failed: {e}. Falling back.")
        return get_mock_roadmap(career_name)

def analyze_resume(resume_text, target_role="General software/data role"):
    """
    Analyzes resume text for ATS compatibility, scoring, missing keywords, and section tips.
    """
    model = get_gemini_model()
    if not model:
        return get_mock_resume_analysis(resume_text, target_role)

    prompt = f"""
    Analyze the following Resume text and score it against the target role: "{target_role}".
    Resume Content:
    {resume_text}

    Evaluate:
    1. Resume Score (0-100)
    2. ATS compatibility rating (Excellent, Good, Fair, Poor)
    3. Missing key industry keywords or skills
    4. Actionable suggestions for Summary, Experience, Skills, Education

    Respond ONLY with a JSON object:
    {{
        "resume_score": 82,
        "ats_compatibility": "Good",
        "missing_keywords": ["Kubernetes", "CI/CD Pipelines", "System Design"],
        "section_feedback": {{
            "Summary": "Add a metrics-driven summary emphasizing impact.",
            "Experience": "Use active action verbs and STAR methodology.",
            "Skills": "Group skills into Languages, Frameworks, and Tools.",
            "Education": "Highlight CGPA/SPI and certifications."
        }}
    }}
    Respond with raw JSON only.
    """
    try:
        response = model.generate_content(prompt)
        text = response.text.strip()
        if text.startswith("```json"):
            text = text[7:]
        if text.endswith("```"):
            text = text[:-3]
        return json.loads(text.strip())
    except Exception as e:
        logger.error(f"Gemini resume analysis failed: {e}. Falling back.")
        return get_mock_resume_analysis(resume_text, target_role)

def generate_mock_interview_questions(role):
    """Generates 5 realistic interview questions for a role."""
    model = get_gemini_model()
    if not model:
        return get_mock_interview_questions_fallback(role)

    prompt = f"""
    Generate 5 realistic and challenging interview questions for the role: "{role}".
    Provide a mix of technical coding, system design, and situational behavioral questions.
    Respond ONLY with a JSON array of 5 strings:
    ["Question 1", "Question 2", "Question 3", "Question 4", "Question 5"]
    Raw JSON only.
    """
    try:
        response = model.generate_content(prompt)
        text = response.text.strip()
        if text.startswith("```json"):
            text = text[7:]
        if text.endswith("```"):
            text = text[:-3]
        return json.loads(text.strip())
    except Exception as e:
        logger.error(f"Gemini interview generation failed: {e}. Falling back.")
        return get_mock_interview_questions_fallback(role)

def evaluate_mock_interview(role, questions_answers):
    """Evaluates user mock interview answers and provides scoring."""
    model = get_gemini_model()
    if not model:
        return get_mock_interview_evaluation_fallback(role, questions_answers)

    prompt = f"""
    Evaluate the user's performance in a Mock Interview for the role: "{role}".
    Questions and User Answers:
    {json.dumps(questions_answers)}

    Respond ONLY with a JSON object:
    {{
        "confidence_score": 85,
        "communication_analysis": "Clear articulation with logical technical flow.",
        "strengths": ["Strong technical vocabulary", "Good structural problem solving"],
        "weaknesses": ["Missed edge cases", "Behavioral answers lack metric outcomes"],
        "tips": [
            "For technical questions, explain trade-offs between speed and memory optimization.",
            "Use the STAR framework for behavioral responses."
        ]
    }}
    Raw JSON only.
    """
    try:
        response = model.generate_content(prompt)
        text = response.text.strip()
        if text.startswith("```json"):
            text = text[7:]
        if text.endswith("```"):
            text = text[:-3]
        return json.loads(text.strip())
    except Exception as e:
        logger.error(f"Gemini interview evaluation failed: {e}. Falling back.")
        return get_mock_interview_evaluation_fallback(role, questions_answers)

def chat_with_coach(history, new_message):
    """Chats with user as DNA Coach."""
    model = get_gemini_model()
    if not model:
        return get_mock_coach_chat(history, new_message)

    formatted_history = []
    for msg in history[-10:]:
        role = "user" if msg['sender'] == "user" else "model"
        formatted_history.append({"role": role, "parts": [msg['message']]})

    try:
        chat = model.start_chat(history=formatted_history)
        prompt = f"""
        You are 'DNA Coach', an expert AI career counselor.
        User query: "{new_message}"
        Provide practical, encouraging advice in 2-3 concise paragraphs.
        """
        response = chat.send_message(prompt)
        return response.text
    except Exception as e:
        logger.error(f"Gemini chat failed: {e}. Falling back.")
        return get_mock_coach_chat(history, new_message)

# ==========================================
# DYNAMIC FALLBACK GENERATORS
# ==========================================

def get_mock_career_matches(skills, interests, academic_background=None, languages=None, mbti=None):
    cgpa_spi = (academic_background or {}).get('cgpa_spi', '8.5')
    major = (academic_background or {}).get('major', 'Computer Science')
    lang_str = ", ".join(languages) if languages else "Python, English"
    
    return [
        {
            "career_name": "AI & ML Engineer",
            "match_percentage": 96,
            "salary_range": "$115,000 - $180,000",
            "demand_level": "Critical",
            "growth_potential": "+38% over next 5 years",
            "required_skills": ["Python", "PyTorch", "LLMs", "Machine Learning", "FastAPI"],
            "description": "Engineers deep learning models, neural networks, and scalable AI microservices.",
            "ai_explanation": f"Based on your {cgpa_spi} CGPA/SPI in {major}, proficiency in {lang_str}, and {mbti or 'INTJ'} personality, you demonstrate high analytical aptitude for AI model development."
        },
        {
            "career_name": "Data Scientist & Analytics Lead",
            "match_percentage": 91,
            "salary_range": "$98,000 - $150,000",
            "demand_level": "High",
            "growth_potential": "+24% over next 5 years",
            "required_skills": ["Python", "SQL", "Pandas", "Statistics", "Data Visualization"],
            "description": "Extracts predictive insights from multi-dimensional datasets to guide executive business decisions.",
            "ai_explanation": f"Your strong academic foundation ({cgpa_spi} CGPA) and programming knowledge in {lang_str} make you well suited to lead data science initiatives."
        },
        {
            "career_name": "Full Stack Cloud Developer",
            "match_percentage": 87,
            "salary_range": "$88,000 - $135,000",
            "demand_level": "High",
            "growth_potential": "+16% over next 5 years",
            "required_skills": ["React.js", "Node.js", "JavaScript", "PostgreSQL", "Docker"],
            "description": "Constructs modern frontends, REST APIs, microservices, and automated cloud deployments.",
            "ai_explanation": f"Your technical skills and knowledge of web development tools align well with scalable software engineering roles."
        },
        {
            "career_name": "Cybersecurity Specialist",
            "match_percentage": 83,
            "salary_range": "$92,000 - $140,000",
            "demand_level": "Critical",
            "growth_potential": "+33% over next 5 years",
            "required_skills": ["Network Security", "Linux", "Penetration Testing", "Cryptography"],
            "description": "Protects digital assets and cloud infrastructure against cyber threats and security breaches.",
            "ai_explanation": "Your structured problem-solving approach matches the investigative nature of cybersecurity operations."
        },
        {
            "career_name": "Product Manager",
            "match_percentage": 79,
            "salary_range": "$102,000 - $155,000",
            "demand_level": "Medium-High",
            "growth_potential": "+13% over next 5 years",
            "required_skills": ["Agile Methods", "Product Strategy", "User Research", "KPI Metrics"],
            "description": "Directs end-to-end software product lifecycles, leading engineering, design, and business teams.",
            "ai_explanation": "Your communication skills and academic achievements position you well for product strategy roles."
        },
        {
            "career_name": "UX/UI Product Designer",
            "match_percentage": 75,
            "salary_range": "$78,000 - $122,000",
            "demand_level": "Medium",
            "growth_potential": "+10% over next 5 years",
            "required_skills": ["Figma", "User Flows", "Prototyping", "Design Systems"],
            "description": "Designs intuitive, user-centric interfaces and interactive digital journeys.",
            "ai_explanation": "Your visual design interest combined with empathy maps well to digital product design."
        }
    ]

def get_mock_skill_gap_analysis(career_name, skills, languages=None, academic_background=None):
    user_skills = skills or ["Python", "Problem Solving"]
    user_langs = languages or ["English", "Python"]
    
    missing = ["PyTorch", "Docker", "System Design", "Cloud Infrastructure"]
    current = user_skills + [l for l in user_langs if l not in user_skills]
    
    return {
        "career_name": career_name,
        "gap_score": 72,
        "current_skills": current[:4],
        "required_skills": current[:4] + missing[:3],
        "missing_skills": missing[:3],
        "recommendations": {
            "courses": [
                {
                    "skill": missing[0],
                    "course_title": f"Mastering {missing[0]} for {career_name}",
                    "provider": "Coursera / Stanford Partner",
                    "duration": "4-6 weeks",
                    "relevance": "Critical"
                },
                {
                    "skill": missing[1],
                    "course_title": f"Containerization & Microservices with {missing[1]}",
                    "provider": "Udemy / Tech Academy",
                    "duration": "3 weeks",
                    "relevance": "High"
                }
            ],
            "certifications": [f"Certified {career_name} Professional", "AWS Solutions Architect"],
            "projects": [f"Build an open-source {career_name} pipeline using {missing[0]}"]
        }
    }

def get_mock_roadmap(career_name):
    return {
        "career_name": career_name,
        "duration": "24 Months",
        "milestones": [
            {
                "phase": "Foundation",
                "timeline": "Months 0-6",
                "title": "Establish Core Fundamentals",
                "objectives": ["Master essential syntax and theories", "Build basic command-line applications"],
                "actions": [
                    {"name": f"Complete foundational certifications for {career_name}", "status": "completed", "tips": "Focus on daily coding practices."},
                    {"name": "Set up a Github repository portfolio", "status": "pending", "tips": "Publish clean repositories with READMEs."}
                ]
            },
            {
                "phase": "Intermediate",
                "timeline": "Months 6-12",
                "title": "Build Applied Knowledge & Projects",
                "objectives": ["Learn industry frameworks", "Develop full-stack or data projects"],
                "actions": [
                    {"name": f"Complete 3 portfolio projects in {career_name}", "status": "pending", "tips": "Document API endpoints and architecture."}
                ]
            },
            {
                "phase": "Advanced",
                "timeline": "Months 12-18",
                "title": "Industry Integration & Cloud Scaling",
                "objectives": ["Optimize systems for speed and security", "Deploy microservices"],
                "actions": [
                    {"name": "Build cloud integration with Docker/Kubernetes", "status": "pending", "tips": "Implement database indexing and caching."}
                ]
            },
            {
                "phase": "Expert",
                "timeline": "Months 18-24",
                "title": "Deployment, Portfolio & Job Prep",
                "objectives": ["Clean code reviews", "Practice mock interviews"],
                "actions": [
                    {"name": "Conduct mock interview simulations", "status": "pending", "tips": "Use CareerDNA's mock simulator to refine STAR answers."}
                ]
            }
        ]
    }

def get_mock_resume_analysis(resume_text, target_role):
    text_length = len(resume_text or "")
    score = 55 + (text_length % 35)
    ats = "Fair" if score < 65 else "Good" if score < 85 else "Excellent"
    
    return {
        "resume_score": score,
        "ats_compatibility": ats,
        "missing_keywords": ["CI/CD Pipelines", "Containerization", "System Architecture", "REST APIs", "Unit Testing"],
        "section_feedback": {
            "Summary": "Add quantifiable metrics (e.g. '% efficiency improved' or '$ saved').",
            "Experience": "Use strong active action verbs (e.g., 'Engineered', 'Architected').",
            "Skills": "Group skills logically into Programming Languages, Frameworks, and Tools.",
            "Education": "Highlight CGPA/SPI score and relevant certifications."
        }
    }

def get_mock_interview_questions_fallback(role):
    return [
        f"Can you explain your experience with the primary technologies used in {role}?",
        f"What was the most challenging technical project you built, and how did you resolve its issues?",
        f"How do you handle disagreements on technical choices within an engineering team?",
        f"Describe a situation where a system performance bottleneck occurred. What was your diagnosis process?",
        f"Why are you interested in becoming a {role} and how do you stay updated on latest industry innovations?"
    ]

def get_mock_interview_evaluation_fallback(role, questions_answers):
    return {
        "confidence_score": 84,
        "communication_analysis": "Clear articulation with structured explanations. Focus on quantifying final project outcomes.",
        "strengths": [
            "Honest acknowledgement of technical boundaries",
            "Excellent understanding of architecture trade-offs"
        ],
        "weaknesses": [
            "Did not elaborate on cloud microservice options",
            "Behavioral answers lack metric-driven outcome statements"
        ],
        "tips": [
            "In technical questions, explicitly mention how you measure speed, memory, and database indexing optimization.",
            "Utilize the STAR framework (Situation, Task, Action, Result) for behavioral responses."
        ]
    }

def get_mock_coach_chat(history, new_message):
    msg_lower = new_message.lower()
    if "resume" in msg_lower:
        return "To optimize your resume for ATS systems, make sure you parse keywords directly from the target job description. Focus on placing metrics (like 'improved load time by 40%') in your bullet points. Use our Resume Analyzer tool on the sidebar to get instant feedback!"
    elif "interview" in msg_lower:
        return "Interview preparation is key. I recommend structuring answers around the STAR methodology (Situation, Task, Action, Result). You can practice this right here in the Mock Interview section, and I'll score your answers!"
    elif "roadmap" in msg_lower or "study" in msg_lower:
        return "Creating a learning plan can feel overwhelming, but breaking it down into distinct phases makes it manageable. Focus first on the Foundation before jumping into advanced cloud deployments. Check out your personalized Roadmap tab!"
    else:
        return f"That is a great question regarding your career path. To grow as a professional, it is essential to balance hard technical skills with soft skills like team collaboration and structured communications. Update your Career DNA Assessment so we can tailor recommendations to your target roles."
