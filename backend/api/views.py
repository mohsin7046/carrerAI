from django.shortcuts import get_object_or_404
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework.authtoken.models import Token

from .models import UserProfile, CareerMatch, CareerRoadmap, AICoachMessage, MockInterviewSession
from .serializers import (
    UserSerializer, UserProfileSerializer, CareerMatchSerializer,
    CareerRoadmapSerializer, AICoachMessageSerializer, MockInterviewSessionSerializer
)
from . import ai_helper

# ==========================================
# AUTHENTICATION ENDPOINTS
# ==========================================

@api_view(['POST'])
@permission_classes([AllowAny])
def signup_view(request):
    """Handles User Signup and Profile initialization."""
    serializer = UserSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        token, created = Token.objects.get_or_create(user=user)
        return Response({
            'token': token.key,
            'user': UserSerializer(user).data
        }, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    """Handles User Authentication and Token generation."""
    username = request.data.get('username')
    password = request.data.get('password')
    
    if not username or not password:
        return Response({'error': 'Please provide both username and password.'}, status=status.HTTP_400_BAD_REQUEST)
        
    user = authenticate(username=username, password=password)
    if user:
        token, created = Token.objects.get_or_create(user=user)
        return Response({
            'token': token.key,
            'user': UserSerializer(user).data
        }, status=status.HTTP_200_OK)
        
    return Response({'error': 'Invalid Credentials.'}, status=status.HTTP_401_UNAUTHORIZED)

@api_view(['GET', 'PUT', 'PATCH'])
@permission_classes([IsAuthenticated])
def profile_view(request):
    """Gets or updates the User Profile."""
    profile = get_object_or_404(UserProfile, user=request.user)
    
    if request.method == 'GET':
        serializer = UserProfileSerializer(profile)
        return Response(serializer.data)
        
    serializer = UserProfileSerializer(profile, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def current_user_view(request):
    """Returns details of the currently logged-in user."""
    serializer = UserSerializer(request.user)
    return Response(serializer.data)

# ==========================================
# ASSESSMENT & CAREER MATCHING ENDPOINTS
# ==========================================

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def save_assessment_view(request):
    """
    Saves User Assessment results and triggers Gemini matching engine
    to automatically generate and save career match cards.
    """
    profile = get_object_or_404(UserProfile, user=request.user)
    
    # Extract survey answers
    academic = request.data.get('academic_background', {})
    skills = request.data.get('skills', [])
    interests = request.data.get('interests', [])
    mbti = request.data.get('mbti_personality', '')
    
    # Update profile
    profile.academic_background = academic
    profile.skills = skills
    profile.interests = interests
    profile.mbti_personality = mbti
    profile.assessment_completed = True
    profile.save()
    
    # Run Career Match Algorithm via Gemini/Fallback
    matches_data = ai_helper.generate_career_matches(skills, interests, academic)
    
    # Clear previous matches
    CareerMatch.objects.filter(user=request.user).delete()
    
    # Save matches to Database
    saved_matches = []
    for match in matches_data:
        m = CareerMatch.objects.create(
            user=request.user,
            career_name=match.get('career_name', 'General Role'),
            match_percentage=match.get('match_percentage', 70),
            salary_range=match.get('salary_range', '$60k - $100k'),
            demand_level=match.get('demand_level', 'Medium'),
            growth_potential=match.get('growth_potential', '+10%'),
            required_skills=match.get('required_skills', []),
            description=match.get('description', ''),
            ai_explanation=match.get('ai_explanation', '')
        )
        saved_matches.append(CareerMatchSerializer(m).data)
        
    return Response({
        'message': 'Assessment saved and careers matched successfully.',
        'matches': saved_matches,
        'profile': UserProfileSerializer(profile).data
    }, status=status.HTTP_200_OK)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def career_matches_view(request):
    """Returns user career match results."""
    matches = CareerMatch.objects.filter(user=request.user).order_by('-match_percentage')
    serializer = CareerMatchSerializer(matches, many=True)
    return Response(serializer.data)

# ==========================================
# ROADMAP ENDPOINTS
# ==========================================

@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def career_roadmap_view(request):
    """
    POST: Triggers Gemini to generate a personalized career roadmap.
    GET: Retrieves the current saved roadmaps for the user.
    """
    if request.method == 'GET':
        roadmaps = CareerRoadmap.objects.filter(user=request.user)
        serializer = CareerRoadmapSerializer(roadmaps, many=True)
        return Response(serializer.data)
        
    career_name = request.data.get('career_name')
    if not career_name:
        return Response({'error': 'Please provide a career_name.'}, status=status.HTTP_400_BAD_REQUEST)
        
    profile = get_object_or_404(UserProfile, user=request.user)
    
    # Call Gemini to generate customized roadmap
    roadmap_data = ai_helper.generate_career_roadmap(
        career_name, profile.skills, profile.interests, profile.academic_background
    )
    
    # Save roadmap
    CareerRoadmap.objects.filter(user=request.user, career_name=career_name).delete()
    roadmap_obj = CareerRoadmap.objects.create(
        user=request.user,
        career_name=career_name,
        roadmap_json=roadmap_data
    )
    
    return Response(CareerRoadmapSerializer(roadmap_obj).data, status=status.HTTP_201_CREATED)

# ==========================================
# AI COACH (CHAT) ENDPOINTS
# ==========================================

@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def ai_coach_chat_view(request):
    """
    GET: Retrieves last 30 coaching messages.
    POST: Processes a message from the user and generates the Coach response.
    """
    if request.method == 'GET':
        messages = AICoachMessage.objects.filter(user=request.user).order_by('timestamp')
        serializer = AICoachMessageSerializer(messages, many=True)
        return Response(serializer.data)
        
    user_message = request.data.get('message')
    if not user_message:
        return Response({'error': 'Message body cannot be empty.'}, status=status.HTTP_400_BAD_REQUEST)
        
    # Get conversation history
    history_queryset = AICoachMessage.objects.filter(user=request.user).order_by('timestamp')
    history = [{'sender': m.sender, 'message': m.message} for m in history_queryset]
    
    # Save user message
    AICoachMessage.objects.create(user=request.user, sender='user', message=user_message)
    
    # Generate Coach reply
    coach_reply = ai_helper.chat_with_coach(history, user_message)
    
    # Save coach reply
    coach_msg = AICoachMessage.objects.create(user=request.user, sender='coach', message=coach_reply)
    
    return Response(AICoachMessageSerializer(coach_msg).data, status=status.HTTP_201_CREATED)

# ==========================================
# RESUME ANALYZER ENDPOINTS
# ==========================================

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def analyze_resume_view(request):
    """
    Receives resume text, analyzes ATS suitability, scores, and updates profile.
    """
    resume_text = request.data.get('resume_text', '')
    target_role = request.data.get('target_role', 'Software Developer')
    
    if not resume_text:
        return Response({'error': 'Please provide resume text to analyze.'}, status=status.HTTP_400_BAD_REQUEST)
        
    # Process with Gemini/Fallback
    analysis = ai_helper.analyze_resume(resume_text, target_role)
    
    # Update profile
    profile = get_object_or_404(UserProfile, user=request.user)
    profile.resume_content = resume_text
    profile.resume_score = analysis.get('resume_score', 0)
    profile.resume_feedback = analysis
    profile.save()
    
    return Response(analysis, status=status.HTTP_200_OK)

# ==========================================
# MOCK INTERVIEW ENDPOINTS
# ==========================================

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def start_mock_interview_view(request):
    """
    Generates interview questions and initiates a MockInterviewSession.
    """
    role = request.data.get('role')
    if not role:
        return Response({'error': 'Please provide a role for the interview.'}, status=status.HTTP_400_BAD_REQUEST)
        
    questions = ai_helper.generate_mock_interview_questions(role)
    
    # Setup database record
    # Structure of questions_answers: [{"question": q, "answer": ""}]
    qa_structure = [{'question': q, 'answer': ''} for q in questions]
    
    session = MockInterviewSession.objects.create(
        user=request.user,
        role=role,
        questions_answers=qa_structure,
        completed=False
    )
    
    return Response(MockInterviewSessionSerializer(session).data, status=status.HTTP_201_CREATED)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def submit_mock_interview_view(request):
    """
    Accepts user answers, calls AI feedback engine, and marks session as complete.
    """
    session_id = request.data.get('session_id')
    qa_answers = request.data.get('questions_answers') # List of {"question": "...", "answer": "..."}
    
    if not session_id or not qa_answers:
        return Response({'error': 'Please provide session_id and questions_answers.'}, status=status.HTTP_400_BAD_REQUEST)
        
    session = get_object_or_404(MockInterviewSession, id=session_id, user=request.user)
    
    # Evaluate answers via Gemini
    feedback = ai_helper.evaluate_mock_interview(session.role, qa_answers)
    
    # Save back
    session.questions_answers = qa_answers
    session.feedback_json = feedback
    session.completed = True
    session.save()
    
    return Response(MockInterviewSessionSerializer(session).data, status=status.HTTP_200_OK)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def interview_history_view(request):
    """Returns past interview history."""
    sessions = MockInterviewSession.objects.filter(user=request.user).order_by('-created_at')
    serializer = MockInterviewSessionSerializer(sessions, many=True)
    return Response(serializer.data)

# ==========================================
# SKILL GAP ANALYSIS ENDPOINT
# ==========================================

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def skill_gap_analysis_view(request):
    """
    Compares the user's current skills against a specific career's required skills.
    Calculates overlap, identifying missing skills and generating recommendations.
    """
    career_name = request.query_params.get('career')
    if not career_name:
        return Response({'error': 'Please specify a career parameter.'}, status=status.HTTP_400_BAD_REQUEST)
        
    profile = get_object_or_404(UserProfile, user=request.user)
    match_card = CareerMatch.objects.filter(user=request.user, career_name=career_name).first()
    
    # Standard fallback required skills if match card doesn't exist
    required_skills = match_card.required_skills if match_card else ["Python", "Algorithms", "Git", "System Design", "Cloud Infrastructure"]
    
    # Lowercase lists for comparison
    user_skills_lower = [s.lower() for s in (profile.skills or [])]
    
    current_skills = []
    missing_skills = []
    
    for skill in required_skills:
        if skill.lower() in user_skills_lower:
            current_skills.append(skill)
        else:
            missing_skills.append(skill)
            
    # Calculate score
    total = len(required_skills)
    matched = len(current_skills)
    gap_score = int((matched / total) * 100) if total > 0 else 0
    
    # Course / certified recommendations based on missing skills
    courses = []
    for skill in missing_skills:
        courses.append({
            'skill': skill,
            'course_title': f"Mastering {skill} - Advanced Certification",
            'provider': "Coursera / CareerDNA Partner",
            'duration': "4-8 weeks",
            'relevance': "High"
        })
        
    return Response({
        'career_name': career_name,
        'gap_score': gap_score,
        'current_skills': current_skills,
        'required_skills': required_skills,
        'missing_skills': missing_skills,
        'recommendations': {
            'courses': courses[:4], # limit to 4
            'certifications': [f"{skill} Associate Professional" for skill in missing_skills[:2]],
            'projects': [f"Build an open-source {skill} integration" for skill in missing_skills[:2]]
        }
    }, status=status.HTTP_200_OK)
