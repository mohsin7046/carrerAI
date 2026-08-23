# CareerDNA AI - System Architecture

This document explains the full-stack system architecture of the **CareerDNA AI** platform.

---

## 1. Architectural Overview

CareerDNA AI is structured as a decoupled client-server application:

```mermaid
graph TD
    Client[React.js Frontend - SPA] <-->|HTTP/REST with Token Auth| Server[Django Backend - Python]
    Server <-->|PostgreSQL Protocol| DB[(Supabase Database)]
    Server <-->|Google Cloud SDK| Gemini[Gemini 1.5 Flash API]
```

1. **Frontend (React.js)**: A Single Page Application (SPA) powered by Vite. Communicates with Django using standard Token-based authentication in headers. If the server is offline, the client can fall back to an active sandbox simulation using local mock states, guaranteeing high reliability.
2. **Backend (Django)**: Built using Python, Django, and Django REST Framework. Exposes REST API views, validates request schemas, handles model migrations, and routes AI generation pipelines.
3. **Database (Supabase PostgreSQL)**: Stores accounts, profile configurations, assessments data, generated roadmaps, mock interview history, and coach chat logs. Standard Django ORM maps these structures.
4. **AI Engine (Google Gemini API)**: Powers automated resume scoring, personalized study roadmap creation, AI coach dialogue, and mock interview critiques.

---

## 2. API Endpoints

The Django backend exposes the following endpoints under `/api/`:

| Path | Method | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `auth/signup/` | `POST` | Registers a new account, generates profile, returns auth token | No |
| `auth/login/` | `POST` | Authenticates username/password, returns auth token | No |
| `auth/profile/` | `GET/PUT` | Fetches or updates details of the user profile | Yes |
| `assessment/save/` | `POST` | Saves survey answers, updates skills/interests, triggers AI match | Yes |
| `careers/matches/` | `GET` | Retrieves match percentages, salary estimates, growth potentials | Yes |
| `careers/roadmap/` | `GET/POST` | Generates or fetches personalized 24-month roadmap timelines | Yes |
| `ai/coach/chat/` | `GET/POST` | Sends queries to the AI Career Coach, returns history | Yes |
| `ai/resume/analyze/` | `POST` | Evaluates resume text for ATS, returns score and keywords | Yes |
| `ai/interview/start/` | `POST` | Generates 5 interview questions for a selected role | Yes |
| `ai/interview/submit/` | `POST` | Evaluates answers, returns communication critique and score | Yes |
| `ai/skill-gap/` | `GET` | Compares profile skills with required career skills, return gaps | Yes |

---

## 3. Database Schema

The database relies on five primary Django tables:

### UserProfile
- `user`: One-to-One link to Django `User`
- `full_name`: String (255)
- `phone`: String (50)
- `avatar`: String (255)
- `academic_background`: JSONB (education, major, grades, achievements)
- `skills`: JSONB (list of skill names)
- `interests`: JSONB (list of interest categories)
- `mbti_personality`: String (50)
- `resume_content`: Text
- `resume_score`: Integer
- `resume_feedback`: JSONB (ATS compatibility, keyword critiques)

### CareerMatch
- `user`: Foreign Key to `User`
- `career_name`: String (255)
- `match_percentage`: Integer
- `salary_range`: String (100)
- `demand_level`: String (100)
- `growth_potential`: String (100)
- `required_skills`: JSONB (array of skill tags)
- `description`: Text
- `ai_explanation`: Text

### CareerRoadmap
- `user`: Foreign Key to `User`
- `career_name`: String (255)
- `roadmap_json`: JSONB (complete milestone stages: Foundation to Expert)

### AICoachMessage
- `user`: Foreign Key to `User`
- `sender`: String (10) ['user' or 'coach']
- `message`: Text
- `timestamp`: DateTime

### MockInterviewSession
- `user`: Foreign Key to `User`
- `role`: String (255)
- `questions_answers`: JSONB (list of question and answer dialogues)
- `feedback_json`: JSONB (scores, communication remarks, and tips)
- `completed`: Boolean

---

## 4. AI Engine & Prompting Strategy

We configure Google's `gemini-1.5-flash` model for high-speed generation:
1. **JSON Output Constraints**: Prompts require the model to respond *only* with raw JSON objects containing specific keys. This allows the backend to parse the text directly using `json.loads()` and update database tables, bypassing standard conversational wrappers.
2. **Context Padding**: When requesting roadmaps, profile skills, interests, and academic details are compiled into the prompt. This ensures the roadmap phase actions (such as suggest certifications or projects) are directly relevant to what the user already knows versus what is missing.
3. **Safety Fallbacks**: All helper triggers are wrapped in exception catch clauses. If the Gemini API key is missing or fails due to network throttles, the helper immediately activates standard mock generators to return structured sandbox data.
