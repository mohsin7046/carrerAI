from django.db import models
from django.contrib.auth.models import User

class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    full_name = models.CharField(max_length=255, blank=True)
    phone = models.CharField(max_length=50, blank=True)
    avatar = models.CharField(max_length=255, blank=True, default='avatar_default')
    
    # Career DNA Assessment Data
    academic_background = models.JSONField(default=dict, blank=True) 
    # e.g. { "education": "B.Tech", "major": "Computer Science", "cgpa_spi": "8.7", "grades": "A+", "achievements": "Hackathon Winner", "work_preference": "Remote" }
    skills = models.JSONField(default=list, blank=True) # e.g. ["Python", "Machine Learning", "System Design"]
    languages = models.JSONField(default=list, blank=True) # e.g. ["English", "Hindi", "Python", "C++", "JavaScript"]
    interests = models.JSONField(default=list, blank=True) # e.g. ["Artificial Intelligence", "Robotics"]
    mbti_personality = models.CharField(max_length=50, blank=True) # e.g. INTJ, ENFP
    assessment_completed = models.BooleanField(default=False)
    
    # Resume Analyzer Data
    resume_content = models.TextField(blank=True)
    resume_score = models.IntegerField(default=0)
    resume_feedback = models.JSONField(default=dict, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.username}'s Profile"

class UserActivityLog(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='activities')
    action_type = models.CharField(max_length=100) # LOGIN, SIGNUP, ASSESSMENT_SUBMITTED, ROADMAP_GENERATED, RESUME_ANALYZED, INTERVIEW_COMPLETED, COACH_CHAT
    description = models.TextField()
    timestamp = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-timestamp']

    def __str__(self):
        return f"{self.user.username} - {self.action_type} at {self.timestamp}"

class CareerMatch(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='career_matches')
    career_name = models.CharField(max_length=255)
    match_percentage = models.IntegerField(default=0)
    salary_range = models.CharField(max_length=100)
    demand_level = models.CharField(max_length=100) # e.g. High, Medium, Critical
    growth_potential = models.CharField(max_length=100) # e.g. +22% over 5 years
    required_skills = models.JSONField(default=list)
    description = models.TextField(blank=True)
    ai_explanation = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} matches {self.career_name} ({self.match_percentage}%)"

class CareerRoadmap(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='roadmaps')
    career_name = models.CharField(max_length=255)
    roadmap_json = models.JSONField(default=dict) # stages: Foundation, Intermediate, Advanced, Expert
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Roadmap for {self.user.username} - {self.career_name}"

class AICoachMessage(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='coach_messages')
    sender = models.CharField(max_length=10) # 'user' or 'coach'
    message = models.TextField()
    timestamp = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Message from {self.sender} to {self.user.username} at {self.timestamp}"

class MockInterviewSession(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='interview_sessions')
    role = models.CharField(max_length=255)
    questions_answers = models.JSONField(default=list) # e.g. [{"question": "...", "answer": "..."}]
    feedback_json = models.JSONField(default=dict, blank=True) # e.g. {"confidence_score": 80, "improvement": "..."}
    completed = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Mock Interview for {self.role} - {self.user.username}"
