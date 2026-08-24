from rest_framework import serializers
from django.contrib.auth.models import User
from .models import (
    UserProfile, UserActivityLog, CareerMatch, 
    CareerRoadmap, AICoachMessage, MockInterviewSession
)

class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserProfile
        fields = [
            'full_name', 'phone', 'avatar',
            'academic_background', 'skills', 'languages', 'interests',
            'mbti_personality', 'assessment_completed',
            'resume_content', 'resume_score', 'resume_feedback',
            'created_at', 'updated_at'
        ]

class UserActivityLogSerializer(serializers.ModelSerializer):
    username = serializers.ReadOnlyField(source='user.username')

    class Meta:
        model = UserActivityLog
        fields = ['id', 'username', 'action_type', 'description', 'timestamp']

class UserSerializer(serializers.ModelSerializer):
    profile = UserProfileSerializer(required=False)

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'password', 'is_staff', 'date_joined', 'last_login', 'profile']
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        profile_data = validated_data.pop('profile', {})
        password = validated_data.pop('password')
        user = User.objects.create_user(**validated_data)
        user.set_password(password)
        user.save()
        
        # Create user profile automatically
        UserProfile.objects.create(user=user, **profile_data)
        return user

class CareerMatchSerializer(serializers.ModelSerializer):
    class Meta:
        model = CareerMatch
        fields = '__all__'
        read_only_fields = ['user']

class CareerRoadmapSerializer(serializers.ModelSerializer):
    class Meta:
        model = CareerRoadmap
        fields = '__all__'
        read_only_fields = ['user']

class AICoachMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = AICoachMessage
        fields = '__all__'
        read_only_fields = ['user', 'timestamp']

class MockInterviewSessionSerializer(serializers.ModelSerializer):
    class Meta:
        model = MockInterviewSession
        fields = '__all__'
        read_only_fields = ['user', 'created_at']

class AdminUserDetailSerializer(serializers.ModelSerializer):
    profile = UserProfileSerializer(read_only=True)
    career_matches = CareerMatchSerializer(many=True, read_only=True)
    roadmaps = CareerRoadmapSerializer(many=True, read_only=True)
    interview_sessions = MockInterviewSessionSerializer(many=True, read_only=True)
    activities = UserActivityLogSerializer(many=True, read_only=True)

    class Meta:
        model = User
        fields = [
            'id', 'username', 'email', 'is_staff', 'is_superuser', 
            'date_joined', 'last_login', 'profile', 
            'career_matches', 'roadmaps', 'interview_sessions', 'activities'
        ]
