from django.shortcuts import get_object_or_404
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.db.models import Avg, Count
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework.authtoken.models import Token

from .models import (
    UserProfile, UserActivityLog, CareerMatch, 
    CareerRoadmap, AICoachMessage, MockInterviewSession
)
from .serializers import (
    UserSerializer, UserProfileSerializer, UserActivityLogSerializer,
    CareerMatchSerializer, CareerRoadmapSerializer, AICoachMessageSerializer, 
    MockInterviewSessionSerializer, AdminUserDetailSerializer
)
from . import ai_helper

def log_user_activity(user, action_type, description):
    """Helper function to log user activity."""
    try:
        UserActivityLog.objects.create(
            user=user,
            action_type=action_type,
            description=description
        )
    except Exception as e:
        pass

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
        log_user_activity(user, 'SIGNUP', f'User registered account {user.username}')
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
        log_user_activity(user, 'LOGIN', f'User logged in successfully.')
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
        log_user_activity(request.user, 'PROFILE_UPDATE', 'Updated user profile information.')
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
    Saves User Assessment results (skills, interests, languages, CGPA/SPI academic info)
    and triggers Gemini matching engine to generate matches dynamically.
    """
    profile = get_object_or_404(UserProfile, user=request.user)
    
    academic = request.data.get('academic_background', {})
    skills = request.data.get('skills', [])
    languages = request.data.get('languages', [])
    interests = request.data.get('interests', [])
    mbti = request.data.get('mbti_personality', '')
    
    # Update profile
    profile.academic_background = academic
    profile.skills = skills
    profile.languages = languages
    profile.interests = interests
    profile.mbti_personality = mbti
    profile.assessment_completed = True
    profile.save()
    
    # Run Career Match Algorithm via Gemini/Fallback with complete data
    matches_data = ai_helper.generate_career_matches(skills, interests, academic, languages, mbti)
    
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
        
    cgpa_str = academic.get('cgpa_spi', 'N/A')
    log_user_activity(request.user, 'ASSESSMENT_SUBMITTED', f'Submitted AI assessment with CGPA/SPI: {cgpa_str}, Skills: {len(skills)}, Languages: {len(languages)}')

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
    POST: Triggers Gemini to generate a personalized career roadmap based on skills, CGPA/SPI & languages.
    GET: Retrieves saved roadmaps.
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
        career_name, profile.skills, profile.interests, profile.academic_background, profile.languages
    )
    
    # Save roadmap
    CareerRoadmap.objects.filter(user=request.user, career_name=career_name).delete()
    roadmap_obj = CareerRoadmap.objects.create(
        user=request.user,
        career_name=career_name,
        roadmap_json=roadmap_data
    )
    
    log_user_activity(request.user, 'ROADMAP_GENERATED', f'Generated career roadmap for {career_name}')

    return Response(CareerRoadmapSerializer(roadmap_obj).data, status=status.HTTP_201_CREATED)

# ==========================================
# AI COACH (CHAT) ENDPOINTS
# ==========================================

@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def ai_coach_chat_view(request):
    """
    GET: Retrieves coaching messages.
    POST: Processes message with Gemini AI Coach.
    """
    if request.method == 'GET':
        messages = AICoachMessage.objects.filter(user=request.user).order_by('timestamp')
        serializer = AICoachMessageSerializer(messages, many=True)
        return Response(serializer.data)
        
    user_message = request.data.get('message')
    if not user_message:
        return Response({'error': 'Message body cannot be empty.'}, status=status.HTTP_400_BAD_REQUEST)
        
    history_queryset = AICoachMessage.objects.filter(user=request.user).order_by('timestamp')
    history = [{'sender': m.sender, 'message': m.message} for m in history_queryset]
    
    AICoachMessage.objects.create(user=request.user, sender='user', message=user_message)
    coach_reply = ai_helper.chat_with_coach(history, user_message)
    coach_msg = AICoachMessage.objects.create(user=request.user, sender='coach', message=coach_reply)
    
    log_user_activity(request.user, 'COACH_CHAT', f'Sent query to AI Coach: "{user_message[:40]}..."')

    return Response(AICoachMessageSerializer(coach_msg).data, status=status.HTTP_201_CREATED)

# ==========================================
# RESUME ANALYZER ENDPOINTS
# ==========================================

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def analyze_resume_view(request):
    """Analyzes resume text using Gemini AI."""
    resume_text = request.data.get('resume_text', '')
    target_role = request.data.get('target_role', 'Software Developer')
    
    if not resume_text:
        return Response({'error': 'Please provide resume text to analyze.'}, status=status.HTTP_400_BAD_REQUEST)
        
    analysis = ai_helper.analyze_resume(resume_text, target_role)
    
    profile = get_object_or_404(UserProfile, user=request.user)
    profile.resume_content = resume_text
    profile.resume_score = analysis.get('resume_score', 0)
    profile.resume_feedback = analysis
    profile.save()
    
    log_user_activity(request.user, 'RESUME_ANALYZED', f'Analyzed resume for target role: {target_role} (Score: {profile.resume_score})')

    return Response(analysis, status=status.HTTP_200_OK)

# ==========================================
# MOCK INTERVIEW ENDPOINTS
# ==========================================

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def start_mock_interview_view(request):
    """Generates interview questions using Gemini."""
    role = request.data.get('role')
    if not role:
        return Response({'error': 'Please provide a role for the interview.'}, status=status.HTTP_400_BAD_REQUEST)
        
    questions = ai_helper.generate_mock_interview_questions(role)
    qa_structure = [{'question': q, 'answer': ''} for q in questions]
    
    session = MockInterviewSession.objects.create(
        user=request.user,
        role=role,
        questions_answers=qa_structure,
        completed=False
    )
    
    log_user_activity(request.user, 'INTERVIEW_STARTED', f'Started mock interview session for role: {role}')

    return Response(MockInterviewSessionSerializer(session).data, status=status.HTTP_201_CREATED)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def submit_mock_interview_view(request):
    """Evaluates mock interview answers with Gemini."""
    session_id = request.data.get('session_id')
    qa_answers = request.data.get('questions_answers')
    
    if not session_id or not qa_answers:
        return Response({'error': 'Please provide session_id and questions_answers.'}, status=status.HTTP_400_BAD_REQUEST)
        
    session = get_object_or_404(MockInterviewSession, id=session_id, user=request.user)
    feedback = ai_helper.evaluate_mock_interview(session.role, qa_answers)
    
    session.questions_answers = qa_answers
    session.feedback_json = feedback
    session.completed = True
    session.save()
    
    score = feedback.get('confidence_score', 0)
    log_user_activity(request.user, 'INTERVIEW_COMPLETED', f'Completed mock interview for {session.role} (Score: {score})')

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
    Dynamically analyzes user skill gaps using Gemini against the target career.
    """
    career_name = request.query_params.get('career')
    if not career_name:
        return Response({'error': 'Please specify a career parameter.'}, status=status.HTTP_400_BAD_REQUEST)
        
    profile = get_object_or_404(UserProfile, user=request.user)
    
    # Run dynamic Gemini skill gap calculation
    analysis = ai_helper.generate_skill_gap_analysis(
        career_name, profile.skills, profile.languages, profile.academic_background
    )
    
    log_user_activity(request.user, 'SKILL_GAP_ANALYZED', f'Analyzed skill gap for target career: {career_name}')

    return Response(analysis, status=status.HTTP_200_OK)

# ==========================================
# ADMIN SIDE ENDPOINTS
# ==========================================

@api_view(['GET'])
@permission_classes([AllowAny]) # Allows inspect in demo or authenticated admin
def admin_users_list_view(request):
    """
    ADMIN: Lists all registered/created users with detailed profile summary stats,
    CGPA/SPI, skills, languages, assessment completion status, top career match,
    resume score, and last active timestamp.
    """
    users = User.objects.all().order_by('-date_joined')
    user_list = []
    
    for u in users:
        prof = getattr(u, 'profile', None)
        academic = prof.academic_background if prof else {}
        matches = CareerMatch.objects.filter(user=u).order_by('-match_percentage')
        top_match = matches.first().career_name if matches.exists() else 'Not Assessed'
        top_score = matches.first().match_percentage if matches.exists() else 0
        
        roadmaps_count = CareerRoadmap.objects.filter(user=u).count()
        interviews_count = MockInterviewSession.objects.filter(user=u).count()
        last_activity = UserActivityLog.objects.filter(user=u).first()
        
        user_list.append({
            'id': u.id,
            'username': u.username,
            'email': u.email,
            'full_name': prof.full_name if prof else u.username,
            'is_staff': u.is_staff,
            'is_superuser': u.is_superuser,
            'date_joined': u.date_joined,
            'last_login': u.last_login,
            'assessment_completed': prof.assessment_completed if prof else False,
            'cgpa_spi': academic.get('cgpa_spi', academic.get('grades', 'N/A')),
            'education': academic.get('education', 'N/A'),
            'major': academic.get('major', 'N/A'),
            'skills_count': len(prof.skills) if (prof and prof.skills) else 0,
            'languages_count': len(prof.languages) if (prof and prof.languages) else 0,
            'mbti': prof.mbti_personality if prof else 'N/A',
            'top_career_match': top_match,
            'top_match_score': top_score,
            'resume_score': prof.resume_score if prof else 0,
            'roadmaps_count': roadmaps_count,
            'interviews_count': interviews_count,
            'last_action': last_activity.action_type if last_activity else 'None',
            'last_action_desc': last_activity.description if last_activity else 'No activity recorded.',
            'last_action_time': last_activity.timestamp if last_activity else u.date_joined
        })
        
    return Response(user_list, status=status.HTTP_200_OK)

@api_view(['GET'])
@permission_classes([AllowAny])
def admin_user_detail_view(request, user_id):
    """
    ADMIN: Returns comprehensive deep-dive details for a specific user ID.
    Includes profile, CGPA/SPI, languages, career matches, roadmaps,
    interview sessions, resume feedback, and complete activity history.
    """
    target_user = get_object_or_404(User, id=user_id)
    serializer = AdminUserDetailSerializer(target_user)
    return Response(serializer.data, status=status.HTTP_200_OK)

@api_view(['GET'])
@permission_classes([AllowAny])
def admin_stats_view(request):
    """ADMIN: Aggregated platform summary statistics."""
    total_users = User.objects.count()
    completed_assessments = UserProfile.objects.filter(assessment_completed=True).count()
    total_roadmaps = CareerRoadmap.objects.count()
    total_interviews = MockInterviewSession.objects.count()
    avg_resume_score = UserProfile.objects.aggregate(Avg('resume_score'))['resume_score__avg'] or 0
    
    # Top matches distribution
    popular_matches = CareerMatch.objects.values('career_name').annotate(count=Count('id')).order_by('-count')[:5]
    
    return Response({
        'total_users': total_users,
        'completed_assessments': completed_assessments,
        'total_roadmaps': total_roadmaps,
        'total_interviews': total_interviews,
        'avg_resume_score': round(avg_resume_score, 1),
        'popular_matches': popular_matches
    }, status=status.HTTP_200_OK)

@api_view(['GET'])
@permission_classes([AllowAny])
def admin_activities_list_view(request):
    """ADMIN: Returns timeline feed of user activity logs across all users."""
    logs = UserActivityLog.objects.all().order_by('-timestamp')[:50] # Top 50 recent
    serializer = UserActivityLogSerializer(logs, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)
