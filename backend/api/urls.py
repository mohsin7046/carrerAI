from django.urls import path
from . import views

urlpatterns = [
    # Auth
    path('auth/signup/', views.signup_view, name='api_signup'),
    path('auth/login/', views.login_view, name='api_login'),
    path('auth/profile/', views.profile_view, name='api_profile'),
    path('auth/user/', views.current_user_view, name='api_current_user'),
    
    # Assessments & Career Matches
    path('assessment/save/', views.save_assessment_view, name='api_save_assessment'),
    path('careers/matches/', views.career_matches_view, name='api_career_matches'),
    
    # Career Roadmaps
    path('careers/roadmap/', views.career_roadmap_view, name='api_career_roadmap'),
    
    # AI Coach Chat
    path('ai/coach/chat/', views.ai_coach_chat_view, name='api_coach_chat'),
    
    # Resume Analyzer
    path('ai/resume/analyze/', views.analyze_resume_view, name='api_resume_analyze'),
    
    # Mock Interview
    path('ai/interview/start/', views.start_mock_interview_view, name='api_interview_start'),
    path('ai/interview/submit/', views.submit_mock_interview_view, name='api_interview_submit'),
    path('ai/interview/history/', views.interview_history_view, name='api_interview_history'),
    
    # Skill Gap
    path('ai/skill-gap/', views.skill_gap_analysis_view, name='api_skill_gap'),
]
