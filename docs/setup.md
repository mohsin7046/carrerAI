# Local Setup & Running Guide

This guide helps you set up and run both the **Django Backend** and **React Frontend** for CareerDNA AI.

---

## 1. Prerequisites

Make sure you have the following installed on your machine:
- **Node.js** (v18 or higher) & **npm**
- **Python** (v3.10 or higher)
- **Supabase Account** (optional - if you wish to use Supabase PostgreSQL)

---

## 2. Backend Installation (Python Django)

1. **Clone/Navigate** to the project root directory:
   ```powershell
   cd d:\CarrerDNAAI
   ```

2. **Activate the Virtual Environment**:
   - On Windows (PowerShell):
     ```powershell
     .\venv\Scripts\Activate.ps1
     ```
   - On Windows (Command Prompt):
     ```cmd
     venv\Scripts\activate.bat
     ```
   - On macOS/Linux:
     ```bash
     source venv/bin/activate
     ```

3. **Install Requirements** (if not already done):
   ```bash
   pip install -r backend/requirements.txt
   ```

4. **Environment Variables Configuration**:
   Open `backend/.env` and update the following settings:
   - Provide a `GEMINI_API_KEY` to enable active AI roadmaps, resume feedback, and coaching.
   - If using **Supabase**, uncomment and fill out the database variables:
     ```env
     DB_HOST=db.your-project.supabase.co
     DB_NAME=postgres
     DB_USER=postgres
     DB_PASSWORD=your-secure-supabase-password
     DB_PORT=5432
     ```
     *If these are left blank, Django automatically falls back to a local SQLite database (`db.sqlite3`)*.

5. **Run Migrations**:
   ```bash
   python backend/manage.py makemigrations api
   python backend/manage.py migrate
   ```

6. **Start the Django Development Server**:
   ```bash
   python backend/manage.py runserver
   ```
   The backend server will launch on `http://localhost:8000`.

---

## 3. Frontend Installation (React Vite)

1. **Navigate to the frontend folder**:
   ```bash
   cd d:\CarrerDNAAI\frontend
   ```

2. **Install node dependencies**:
   ```bash
   npm install
   ```
   *(This downloads React, Vite, React Router, and Lucide Icons)*

3. **Start the Vite Dev Server**:
   ```bash
   npm run dev
   ```
   The frontend server will launch (usually on `http://localhost:5173`). Open this URL in your web browser.

---

## 4. Troubleshooting & Connection

- **CORS Issues**: Django is pre-configured with `django-cors-headers` allowing all origins (`CORS_ALLOW_ALL_ORIGINS = True`). If you experience connections failures, check that the Django server is indeed active on port `8000`.
- **API Key Failures**: If your Gemini key is invalid, the console will show warnings, but the application will continue to work using mock responses.
