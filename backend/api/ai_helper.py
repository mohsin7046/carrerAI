import os
import json
import logging
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

# Configure logging
logger = logging.getLogger(__name__)

# Configure Gemini
api_key = os.getenv("GEMINI_API_KEY", "")
if api_key:
    genai.configure(api_key=api_key)
    logger.info("Gemini API configured successfully.")
else:
    logger.warning("GEMINI_API_KEY not found in environment. Using fallback mock generators.")

def get_gemini_model():
    """Returns the Gemini Pro model or None if not configured."""
    if not api_key:
        return None
    try:
        # Using gemini-1.5-flash as it is fast and support structured outputs
        return genai.GenerativeModel('gemini-1.5-flash')
    except Exception as e:
        logger.error(f"Error configuring Gemini model: {e}")
        return None

def generate_career_matches(skills, interests, academic_background):
    """
    Analyzes skills, interests, and academic background to suggest the top 6 careers.
    """
    model = get_gemini_model()
    if not model:
        return get_mock_career_matches(skills, interests)

    prompt = f"""
    You are an advanced AI Career Advisor. Analyze the user's details:
    Skills: {json.dumps(skills)}
    Interests: {json.dumps(interests)}
    Academic Background: {json.dumps(academic_background)}

    Suggest the top 6 modern and future careers that match their profile.
    Respond ONLY with a JSON list of objects matching the schema:
    [
        {{
            "career_name": "Data Scientist",
            "match_percentage": 95,
            "salary_range": "$95,000 - $140,000",
            "demand_level": "High",
            "growth_potential": "+22% over next 5 years",
            "required_skills": ["Python", "SQL", "Machine Learning", "Statistics"],
            "description": "Extracts insights from structured and unstructured data to guide business decision-making.",
            "ai_explanation": "Based on your strong background in Python and interest in solving analytical problems, data science offers a direct alignment to your skills."
        }}
    ]
    Do not include any markdown wrapper or explanation, just the raw JSON array.
    """
    try:
        response = model.generate_content(prompt)
        text = response.text.strip()
        # Clean up code blocks if Gemini returns them
        if text.startswith("```json"):
            text = text[7:]
        if text.endswith("```"):
            text = text[:-3]
        return json.loads(text.strip())
    except Exception as e:
        logger.error(f"Gemini career matching failed: {e}. Falling back to mock data.")
        return get_mock_career_matches(skills, interests)

def generate_career_roadmap(career_name, skills, interests, academic_background):
    """
    Generates a structured, chronological (0-24 Months) roadmap for a specific career path.
    """
    model = get_gemini_model()
    if not model:
        return get_mock_roadmap(career_name)

    prompt = f"""
    Create a highly personalized and professional career roadmap for the career: '{career_name}'.
    Consider the user's current Profile:
    - Current Skills: {json.dumps(skills)}
    - Interests: {json.dumps(interests)}
    - Background: {json.dumps(academic_background)}

    The roadmap must span 0 to 24 months, divided into four clear milestone phases:
    1. Foundation (0-6 months): Basic skills, concepts, and tools they need to learn, highlighting what they already know vs what is new.
    2. Intermediate (6-12 months): Applied skills, building small projects, and setting up environments.
    3. Advanced (12-18 months): Complex industry-grade projects, certifications, and collaboration.
    4. Expert (18-24 months): Career readiness, portfolio optimization, advanced topics, and job hunting.

    Respond ONLY with a valid JSON object containing:
    {{
        "career_name": "{career_name}",
        "duration": "24 Months",
        "milestones": [
            {{
                "phase": "Foundation",
                "timeline": "Months 0-6",
                "title": "Establish the Core Fundamentals",
                "objectives": ["Learn basic python", "Understand statistics"],
                "actions": [
                    {{
                        "name": "Complete Python for Data Science course",
                        "status": "pending",
                        "tips": "Try practicing on HackerRank every day."
                    }}
                ]
            }}
        ]
    }}
    Do not include markdown wrappers, return raw JSON only.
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
        logger.error(f"Gemini roadmap generation failed: {e}. Falling back to mock data.")
        return get_mock_roadmap(career_name)

def analyze_resume(resume_text, target_role="General software/data role"):
    """
    Analyzes resume text for ATS compatibility, scoring, missing keywords, and detailed optimization tips.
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
    4. Actionable bullet-point suggestions for improvement in sections: Summary, Experience, Skills, Education

    Respond ONLY with a JSON object of this structure:
    {{
        "resume_score": 75,
        "ats_compatibility": "Good",
        "missing_keywords": ["Kubernetes", "CI/CD Pipelines", "System Design"],
        "section_feedback": {{
            "Summary": "Add a metrics-driven summary emphasizing business impact.",
            "Experience": "Use active action verbs and format achievements using the STAR methodology (Situation, Task, Action, Result).",
            "Skills": "Group skills logically into categories like Languages, Frameworks, and Tools.",
            "Education": "Ensure relevant certifications are listed at the top."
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
        logger.error(f"Gemini resume analysis failed: {e}. Falling back to mock data.")
        return get_mock_resume_analysis(resume_text, target_role)

def generate_mock_interview_questions(role):
    """
    Generates a set of 5 interview questions based on the role.
    """
    model = get_gemini_model()
    if not model:
        return get_mock_interview_questions_fallback(role)

    prompt = f"""
    Generate 5 realistic and challenging interview questions for the role: "{role}".
    Provide a mix of technical, coding/architectural, and situational behavioral questions.
    Respond ONLY with a JSON array of strings:
    ["Question 1", "Question 2", "Question 3", "Question 4", "Question 5"]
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
        logger.error(f"Gemini interview generation failed: {e}. Falling back.")
        return get_mock_interview_questions_fallback(role)

def evaluate_mock_interview(role, questions_answers):
    """
    Evaluates the user's mock interview answers, scoring and providing detailed critique.
    """
    model = get_gemini_model()
    if not model:
        return get_mock_interview_evaluation_fallback(role, questions_answers)

    prompt = f"""
    Evaluate the user's performance in a Mock Interview for the role: "{role}".
    Here are the questions asked and user answers:
    {json.dumps(questions_answers)}

    Provide feedback including:
    1. Overall Confidence / Quality Score (0-100)
    2. Communication analysis
    3. Strong points
    4. Key areas of improvement
    5. Actionable tips for each question answered

    Respond ONLY with a JSON object of this structure:
    {{
        "confidence_score": 78,
        "communication_analysis": "Clear and structured structure. Could benefit from using the STAR method for behavioral responses.",
        "strengths": ["Excellent technical grasp of the fundamentals", "Clear articulation of system design trade-offs"],
        "weaknesses": ["Missed edge cases in coding questions", "Soft skills answers lacked details on outcomes"],
        "tips": [
            "For Q1: Mention how you handle race conditions.",
            "For Q2: Focus on how you measure team success."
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
        logger.error(f"Gemini interview evaluation failed: {e}. Falling back.")
        return get_mock_interview_evaluation_fallback(role, questions_answers)

def chat_with_coach(history, new_message):
    """
    Simulates a chat conversation with a career coach, taking history into account.
    """
    model = get_gemini_model()
    if not model:
        return get_mock_coach_chat(history, new_message)

    formatted_history = []
    for msg in history[-10:]: # Keep last 10 messages for context
        role = "user" if msg['sender'] == "user" else "model"
        formatted_history.append({"role": role, "parts": [msg['message']]})

    try:
        chat = model.start_chat(history=formatted_history)
        prompt = f"""
        You are 'DNA Coach', a supportive, expert career guidance AI.
        Answer the user's query: "{new_message}" in a helpful, SaaS-oriented, motivating tone.
        Give practical actions and follow-up advice. Keep your response around 2-3 concise paragraphs.
        """
        response = chat.send_message(prompt)
        return response.text
    except Exception as e:
        logger.error(f"Gemini chat failed: {e}. Falling back.")
        return get_mock_coach_chat(history, new_message)

# ==========================================
# FALLBACK MOCK DATA GENERATORS
# ==========================================

def get_mock_career_matches(skills, interests):
    return [
        {
            "career_name": "AI Engineer",
            "match_percentage": 96,
            "salary_range": "$110,000 - $175,000",
            "demand_level": "Critical",
            "growth_potential": "+35% over next 5 years",
            "required_skills": ["Python", "PyTorch", "LLMs", "Machine Learning", "FastAPI"],
            "description": "Designs, builds, and deploys intelligent models and agents using deep learning and LLMs to solve real-world problems.",
            "ai_explanation": "Since you have skills like Python and interest in artificial intelligence, you have a natural match for creating and scaling state-of-the-art AI systems."
        },
        {
            "career_name": "Data Scientist",
            "match_percentage": 92,
            "salary_range": "$95,000 - $145,000",
            "demand_level": "High",
            "growth_potential": "+22% over next 5 years",
            "required_skills": ["Python", "SQL", "Pandas", "Statistics", "Data Visualization"],
            "description": "Analyzes complex datasets to extract actionable business insights, constructing predictive models and dashboard analyses.",
            "ai_explanation": "Your proficiency in analytical thinking paired with programming skills makes you highly competent at finding hidden data trends."
        },
        {
            "career_name": "Full Stack Developer",
            "match_percentage": 88,
            "salary_range": "$85,000 - $130,000",
            "demand_level": "High",
            "growth_potential": "+15% over next 5 years",
            "required_skills": ["React.js", "Node.js", "Javascript", "CSS Grid", "PostgreSQL"],
            "description": "Engineers both client-facing frontends and servers, databases, and microservices behind web applications.",
            "ai_explanation": "You expressed interest in building digital platforms and listed modern javascript experience, making you a strong full-stack candidate."
        },
        {
            "career_name": "Cybersecurity Analyst",
            "match_percentage": 84,
            "salary_range": "$90,000 - $135,000",
            "demand_level": "Critical",
            "growth_potential": "+32% over next 5 years",
            "required_skills": ["Network Security", "Linux", "Penetration Testing", "SIEM Tools", "Cryptography"],
            "description": "Protects organizational infrastructure and data against cyber hazards, performing audits, response, and monitoring.",
            "ai_explanation": "Your problem-solving capability matches cybersecurity's investigative nature, offering high demand and stability."
        },
        {
            "career_name": "Product Manager",
            "match_percentage": 78,
            "salary_range": "$100,000 - $150,000",
            "demand_level": "Medium-High",
            "growth_potential": "+12% over next 5 years",
            "required_skills": ["Agile Methods", "Product Strategy", "User Research", "Metrics & KPI Analysis"],
            "description": "Guides the complete lifecycle of a software product, coordinating between engineering, design, and business teams.",
            "ai_explanation": "Your leadership soft skills combined with high technical appreciation position you well to coordinate cross-functional teams."
        },
        {
            "career_name": "UX/UI Designer",
            "match_percentage": 74,
            "salary_range": "$75,000 - $120,000",
            "demand_level": "Medium",
            "growth_potential": "+9% over next 5 years",
            "required_skills": ["Figma", "User Flows", "Prototyping", "Design Systems", "Usability Testing"],
            "description": "Creates beautiful, intuitive, and accessible user journeys and interfaces across web and mobile ecosystems.",
            "ai_explanation": "Your interest in visual arts and design combined with user empathy supports a creative path in product styling."
        }
    ]

def get_mock_roadmap(career_name):
    return {
        "career_name": career_name,
        "duration": "24 Months",
        "milestones": [
            {
                "phase": "Foundation",
                "timeline": "Months 0-6",
                "title": "Establish Core Foundations",
                "objectives": ["Master essential programming and theory", "Learn primary tooling and workspace setup"],
                "actions": [
                    {"name": f"Complete foundational certifications for {career_name}", "status": "completed", "tips": "Focus on standard modules and active coding practices daily."},
                    {"name": "Set up a Github repository portfolio", "status": "pending", "tips": "Publish even basic scripts to demonstrate steady learning trajectory."}
                ]
            },
            {
                "phase": "Intermediate",
                "timeline": "Months 6-12",
                "title": "Build Applied Knowledge & Libraries",
                "objectives": ["Learn industry frameworks", "Develop multi-page desktop or simple backend apps"],
                "actions": [
                    {"name": f"Complete 3 intermediate projects in {career_name}", "status": "pending", "tips": "Solve structural problems; document API endpoints, databases and logic."},
                    {"name": "Learn git teamwork flows (PRs, Rebasing)", "status": "pending", "tips": "Contribute small fixes to open source projects."}
                ]
            },
            {
                "phase": "Advanced",
                "timeline": "Months 12-18",
                "title": "Industry Integration & Scaling",
                "objectives": ["Optimize systems for efficiency and security", "Build enterprise-grade features"],
                "actions": [
                    {"name": "Build full system integration utilizing microservices", "status": "pending", "tips": "Implement caching, database indexation, and CORS protection."},
                    {"name": "Pass a professional certification exam", "status": "pending", "tips": "Google, AWS, or Azure certifications validate your domain expertize."}
                ]
            },
            {
                "phase": "Expert",
                "timeline": "Months 18-24",
                "title": "Deployment, Portfolio & Job Prep",
                "objectives": ["Clean code reviews", "Optimize resumes and practice live interview scenarios"],
                "actions": [
                    {"name": "Optimize complete portfolio with detailed project Readmes", "status": "pending", "tips": "Include architectural diagrams and video demonstrations."},
                    {"name": "Conduct mock interview simulations", "status": "pending", "tips": "Use CareerDNA's mock simulator to test responses and vocabulary."}
                ]
            }
        ]
    }

def get_mock_resume_analysis(resume_text, target_role):
    # Determine mock score based on text length as a simple mock algorithm
    text_length = len(resume_text or "")
    score = 45 + (text_length % 40)
    ats = "Fair" if score < 60 else "Good" if score < 80 else "Excellent"
    
    return {
        "resume_score": score,
        "ats_compatibility": ats,
        "missing_keywords": ["CI/CD Pipelines", "Containerization", "RESTful API Integration", "Unit Testing", "System Architecture Design"],
        "section_feedback": {
            "Summary": "The summary lacks quantifiable achievements. Add metrics like '% improvement' or '$ value saved'.",
            "Experience": "Focus experience bullet points on outcomes rather than responsibilities. Use action words (e.g. 'Engineered', 'Optimized').",
            "Skills": "Integrate keywords naturally. Add cloud infrastructure toolsets if you have experience in AWS/GCP.",
            "Education": "Position certifications and skills before education to highlight active industry relevance."
        }
    }

def get_mock_interview_questions_fallback(role):
    return [
        f"Can you explain your experience with the primary technologies used in {role}?",
        f"What was the most challenging technical project you built, and how did you resolve its issues?",
        f"How do you handle disagreements on technical choices within a engineering team?",
        f"Describe a situation where a system performance bottleneck occurred. What was your diagnosis process?",
        f"Why are you interested in becoming a {role} and how do you stay updated on latest industry innovations?"
    ]

def get_mock_interview_evaluation_fallback(role, questions_answers):
    return {
        "confidence_score": 82,
        "communication_analysis": "Good cadence, polite tone, and clear conceptual explanations. Responses are logical but need to rely more on metric-driven outcomes.",
        "strengths": [
            "Honest acknowledgement of knowledge boundaries",
            "Excellent understanding of logical flow and user journey mapping",
            "Consistent use of programming terminology"
        ],
        "weaknesses": [
            "Did not elaborate on scalable cloud options",
            "Behavioral answers lack structural detail regarding conflict resolution metrics"
        ],
        "tips": [
            "In technical questions, explicitly mention how you measure speed, memory, and database indexing optimization.",
            "Utilize the STAR framework (Situation, Task, Action, Result) to organize behavioral anecdotes so they conclude with hard metrics."
        ]
    }

def get_mock_coach_chat(history, new_message):
    message_lower = new_message.lower()
    if "resume" in message_lower:
        return "To optimize your resume for ATS systems, make sure you parse keywords directly from the target job description. Focus on placing metrics (like 'improved load time by 40%') in your bullet points rather than simple task checklists. You can use our Resume Analyzer tool on the sidebar to get instant feedback!"
    elif "interview" in message_lower:
        return "Interview preparation is key. I recommend structure answers around the STAR methodology. Start by explaining the Situation and Task, then highlight the Actions you took, and conclude with the Results. You can practice this right here in the Mock Interview section, and I'll score your answers!"
    elif "roadmap" in message_lower or "study" in message_lower:
        return "Creating a learning plan can feel overwhelming, but breaking it down into distinct phases makes it manageable. Focus first on the Foundation (fundamental languages and theories) before jumping into advanced libraries or deployment techniques. Have you checked out your personalized Roadmap tab yet?"
    else:
        return f"That is a great question regarding your career path. To grow as a professional, it is essential to balance hard technical skills (like coding or data analysis) with soft skills like team collaboration and structured communications. I recommend updating your Career DNA Assessment so we can tailor recommendations precisely to your target roles."
