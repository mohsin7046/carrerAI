import os
import sys
import django

# Setup Django environment
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'career_dna.settings')
django.setup()

from django.contrib.auth.models import User
from api.models import (
    UserProfile, UserActivityLog, CareerMatch, 
    CareerRoadmap, AICoachMessage, MockInterviewSession
)

def seed_database():
    print("=== Seeding CareerDNA AI Database ===")

    # 1. Create Static Admin Account
    admin_user, created = User.objects.get_or_create(username='admin')
    admin_user.email = 'admin@careerdna.ai'
    admin_user.set_password('admin123')
    admin_user.is_staff = True
    admin_user.is_superuser = True
    admin_user.save()

    admin_profile, _ = UserProfile.objects.get_or_create(user=admin_user)
    admin_profile.full_name = "System SuperAdmin"
    admin_profile.phone = "+1 (800) 555-ADMIN"
    admin_profile.assessment_completed = True
    admin_profile.mbti_personality = "ENTJ"
    admin_profile.skills = ["System Administration", "Data Governance", "AI Monitoring", "Python"]
    admin_profile.languages = ["English", "Python", "SQL"]
    admin_profile.academic_background = {
        "education": "Master of Science",
        "major": "Computer Science & AI Infrastructure",
        "cgpa_spi": "10.0 / 10.0",
        "grades": "Distinction",
        "achievements": "Lead System Architect",
        "work_preference": "Remote"
    }
    admin_profile.save()
    print("[SUCCESS] Static Admin account created: admin / admin123 (email: admin@careerdna.ai)")

    # 2. Sample Users Data
    sample_users = [
        {
            "username": "mohammad_k",
            "email": "mohammad@careerdna.ai",
            "password": "user123",
            "full_name": "Mohammad Khan",
            "cgpa_spi": "8.9 / 10.0",
            "education": "Bachelor of Technology",
            "major": "Computer Science & Engineering",
            "grades": "Grade A+",
            "achievements": "Smart India Hackathon 2024 Winner, IEEE Paper Author",
            "languages": ["Python", "C++", "Java", "English", "Hindi"],
            "skills": ["Python", "PyTorch", "FastAPI", "System Design", "Docker", "SQL", "Machine Learning"],
            "interests": ["Artificial Intelligence", "Machine Learning", "Robotics"],
            "mbti": "INTJ",
            "work_pref": "Remote",
            "matches": [
                {"name": "AI & ML Engineer", "pct": 96, "sal": "$115,000 - $180,000", "demand": "Critical", "growth": "+38%", "explanation": "Your 8.9 CGPA in Computer Science, fluency in Python & C++, and INTJ problem-solving mindset make you an exceptional fit for AI engineering."},
                {"name": "Data Scientist & Analytics Lead", "pct": 91, "sal": "$98,000 - $150,000", "demand": "High", "growth": "+24%", "explanation": "Your high academic standing and proficiency in SQL and Python support a strong career trajectory in predictive data modeling."},
                {"name": "Full Stack Cloud Developer", "pct": 87, "sal": "$88,000 - $135,000", "demand": "High", "growth": "+16%", "explanation": "Solid backend fundamentals and Docker skill set position you for modern cloud software architectures."}
            ],
            "resume_score": 88,
            "resume_text": "Mohammad Khan - AI & Software Engineer. Skills: Python, PyTorch, C++, System Design, SQL.",
            "interview_role": "AI Engineer",
            "interview_score": 88,
            "activities": [
                ("SIGNUP", "User registered account mohammad_k"),
                ("LOGIN", "User logged in successfully."),
                ("ASSESSMENT_SUBMITTED", "Submitted AI assessment with CGPA/SPI: 8.9 / 10.0, Skills: 7, Languages: 5"),
                ("ROADMAP_GENERATED", "Generated career roadmap for AI & ML Engineer"),
                ("INTERVIEW_COMPLETED", "Completed mock interview for AI Engineer (Score: 88)")
            ]
        },
        {
            "username": "ananya_s",
            "email": "ananya@careerdna.ai",
            "password": "user123",
            "full_name": "Ananya Sharma",
            "cgpa_spi": "9.4 / 10.0",
            "education": "Bachelor of Computer Applications",
            "major": "Data Analytics & Statistics",
            "grades": "O Grade (Outstanding)",
            "achievements": "University Gold Medalist, Published Kaggle Grandmaster",
            "languages": ["Python", "SQL", "R", "English", "Spanish"],
            "skills": ["Python", "SQL", "Pandas", "Tableau", "Scikit-Learn", "Statistics", "Data Visualization"],
            "interests": ["Data Visualization", "Predictive Modeling", "Fintech"],
            "mbti": "ENFJ",
            "work_pref": "Hybrid",
            "matches": [
                {"name": "Data Scientist & Analytics Lead", "pct": 97, "sal": "$105,000 - $160,000", "demand": "High", "growth": "+26%", "explanation": "Your stellar 9.4 CGPA in Statistics paired with Kaggle Grandmaster recognition indicates elite capability in data analytics."},
                {"name": "Business Intelligence Architect", "pct": 92, "sal": "$95,000 - $140,000", "demand": "High", "growth": "+20%", "explanation": "Fluency in SQL and Tableau enables immediate delivery of high-impact executive dashboards."}
            ],
            "resume_score": 92,
            "resume_text": "Ananya Sharma - Data Analyst & Scientist. Skills: Python, R, SQL, Tableau, Predictive Modeling.",
            "interview_role": "Data Scientist",
            "interview_score": 92,
            "activities": [
                ("SIGNUP", "User registered account ananya_s"),
                ("LOGIN", "User logged in successfully."),
                ("ASSESSMENT_SUBMITTED", "Submitted AI assessment with CGPA/SPI: 9.4 / 10.0, Skills: 7, Languages: 5"),
                ("RESUME_ANALYZED", "Analyzed resume for target role: Data Scientist (Score: 92)")
            ]
        },
        {
            "username": "rahul_v",
            "email": "rahul@careerdna.ai",
            "password": "user123",
            "full_name": "Rahul Verma",
            "cgpa_spi": "8.2 / 10.0",
            "education": "Bachelor of Engineering",
            "major": "Information Technology",
            "grades": "Grade A",
            "achievements": "Lead Web Developer for College TechFest",
            "languages": ["JavaScript", "TypeScript", "HTML/CSS", "English", "Hindi"],
            "skills": ["React.js", "Node.js", "TypeScript", "PostgreSQL", "TailwindCSS", "Git", "REST APIs"],
            "interests": ["Web Development", "Cloud Computing", "SaaS Platforms"],
            "mbti": "ENTP",
            "work_pref": "Remote",
            "matches": [
                {"name": "Full Stack Cloud Developer", "pct": 94, "sal": "$90,000 - $140,000", "demand": "High", "growth": "+18%", "explanation": "Your technical skill set in TypeScript, React, and Node.js creates a direct alignment to full-stack engineering roles."},
                {"name": "Frontend Systems Engineer", "pct": 89, "sal": "$85,000 - $125,000", "demand": "High", "growth": "+15%", "explanation": "Proficiency in modern UI frameworks guarantees high component design throughput."}
            ],
            "resume_score": 80,
            "resume_text": "Rahul Verma - Full Stack Engineer. Skills: React, Node, TypeScript, PostgreSQL, TailwindCSS.",
            "interview_role": "Full Stack Developer",
            "interview_score": 84,
            "activities": [
                ("SIGNUP", "User registered account rahul_v"),
                ("LOGIN", "User logged in successfully."),
                ("ASSESSMENT_SUBMITTED", "Submitted AI assessment with CGPA/SPI: 8.2 / 10.0, Skills: 7, Languages: 5")
            ]
        },
        {
            "username": "priya_p",
            "email": "priya@careerdna.ai",
            "password": "user123",
            "full_name": "Priya Patel",
            "cgpa_spi": "9.6 / 10.0",
            "education": "Master of Science",
            "major": "Cybersecurity & Network Defense",
            "grades": "Distinction",
            "achievements": "Certified Ethical Hacker (CEH), National Cyber Olympiad Top 10",
            "languages": ["Python", "Bash", "English", "Gujarati"],
            "skills": ["Network Security", "Linux", "Penetration Testing", "Wireshark", "Metasploit", "Cryptography"],
            "interests": ["Network Security", "Cryptography", "Cloud Defense"],
            "mbti": "ISTJ",
            "work_pref": "Onsite",
            "matches": [
                {"name": "Cybersecurity Operations Specialist", "pct": 98, "sal": "$105,000 - $165,000", "demand": "Critical", "growth": "+35%", "explanation": "Your 9.6 CGPA and CEH certification position you at the top tier for enterprise security defense."},
                {"name": "Cloud Security Architect", "pct": 93, "sal": "$120,000 - $180,000", "demand": "Critical", "growth": "+30%", "explanation": "Deep knowledge of Linux kernel operations and Wireshark network tracing fits cloud infrastructure protection."}
            ],
            "resume_score": 95,
            "resume_text": "Priya Patel - Cybersecurity Specialist. Skills: CEH, Linux, Penetration Testing, Wireshark.",
            "interview_role": "Cybersecurity Specialist",
            "interview_score": 94,
            "activities": [
                ("SIGNUP", "User registered account priya_p"),
                ("LOGIN", "User logged in successfully."),
                ("ASSESSMENT_SUBMITTED", "Submitted AI assessment with CGPA/SPI: 9.6 / 10.0, Skills: 6, Languages: 4"),
                ("INTERVIEW_COMPLETED", "Completed mock interview for Cybersecurity Specialist (Score: 94)")
            ]
        }
    ]

    for u_data in sample_users:
        u, _ = User.objects.get_or_create(username=u_data["username"])
        u.email = u_data["email"]
        u.set_password(u_data["password"])
        u.save()

        p, _ = UserProfile.objects.get_or_create(user=u)
        p.full_name = u_data["full_name"]
        p.skills = u_data["skills"]
        p.languages = u_data["languages"]
        p.interests = u_data["interests"]
        p.mbti_personality = u_data["mbti"]
        p.assessment_completed = True
        p.academic_background = {
            "education": u_data["education"],
            "major": u_data["major"],
            "cgpa_spi": u_data["cgpa_spi"],
            "grades": u_data["grades"],
            "achievements": u_data["achievements"],
            "work_preference": u_data["work_pref"]
        }
        p.resume_content = u_data["resume_text"]
        p.resume_score = u_data["resume_score"]
        p.resume_feedback = {
            "resume_score": u_data["resume_score"],
            "ats_compatibility": "Excellent" if u_data["resume_score"] > 90 else "Good",
            "missing_keywords": ["CI/CD Pipelines", "Docker", "Cloud Native"],
            "section_feedback": {"Summary": "Strong metrics-driven narrative.", "Skills": "Well organized categories."}
        }
        p.save()

        # Matches
        CareerMatch.objects.filter(user=u).delete()
        for m_data in u_data["matches"]:
            CareerMatch.objects.create(
                user=u,
                career_name=m_data["name"],
                match_percentage=m_data["pct"],
                salary_range=m_data["sal"],
                demand_level=m_data["demand"],
                growth_potential=m_data["growth"],
                required_skills=u_data["skills"][:4],
                description=f"Industry leading role for {m_data['name']}.",
                ai_explanation=m_data["explanation"]
            )

        # Roadmap
        top_career = u_data["matches"][0]["name"]
        CareerRoadmap.objects.filter(user=u).delete()
        CareerRoadmap.objects.create(
            user=u,
            career_name=top_career,
            roadmap_json={
                "career_name": top_career,
                "duration": "24 Months",
                "milestones": [
                    {"phase": "Foundation", "timeline": "Months 0-6", "title": "Core Theory & Languages", "actions": [{"name": "Complete certifications", "status": "completed"}]},
                    {"phase": "Intermediate", "timeline": "Months 6-12", "title": "Applied Projects", "actions": [{"name": "Build 3 portfolio apps", "status": "pending"}]}
                ]
            }
        )

        # Mock Interview
        MockInterviewSession.objects.create(
            user=u,
            role=u_data["interview_role"],
            questions_answers=[
                {"question": f"Explain your core experience for {u_data['interview_role']}.", "answer": f"I have built multi-tier applications using {u_data['skills'][0]} and {u_data['skills'][1]}."}
            ],
            feedback_json={"confidence_score": u_data["interview_score"], "strengths": ["Clear technical articulation"], "weaknesses": ["Elaborate more on cloud scale"]},
            completed=True
        )

        # Activities
        UserActivityLog.objects.filter(user=u).delete()
        for act_type, act_desc in u_data["activities"]:
            UserActivityLog.objects.create(
                user=u,
                action_type=act_type,
                description=act_desc
            )

        print(f"[SUCCESS] User created: {u.username} ({u_data['full_name']}) - CGPA: {u_data['cgpa_spi']}")

    print("\n=== Database Seeding Complete! ===")

if __name__ == "__main__":
    seed_database()
