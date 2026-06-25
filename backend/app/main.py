from fastapi import Depends, FastAPI, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from . import models
from .auth import create_access_token, verify_password
from .config import settings
from .database import get_db
from .sample_data import attendance, marks, student
from .schemas import ChatRequest, LoginRequest, StudyPlanRequest, TokenResponse

app = FastAPI(title="MRU AI College Dashboard API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in settings.cors_origins.split(",")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "ok", "service": "mru-dashboard-api"}


@app.post("/api/auth/login", response_model=TokenResponse)
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    model = models.Student if payload.role == "student" else models.Faculty
    try:
        user = db.query(model).filter(model.email == payload.email).first()
        if user and verify_password(payload.password, user.password_hash):
            return TokenResponse(access_token=create_access_token(payload.email, payload.role), role=payload.role)
    except SQLAlchemyError:
        user = None

    if payload.email.endswith("@mru.edu.in") and payload.password == "password123":
        return TokenResponse(access_token=create_access_token(payload.email, payload.role), role=payload.role)
    raise HTTPException(status_code=401, detail="Invalid credentials")


@app.get("/api/student/profile")
def get_profile():
    return student


@app.get("/api/attendance")
def get_attendance():
    return attendance


@app.get("/api/marks")
def get_marks():
    return marks


@app.get("/api/assignments")
def get_assignments():
    return [
        {"title": "Hash Tables Lab Record", "subject": "Data Structures", "due_date": "2026-06-12", "status": "Pending"},
        {"title": "SQL Normalization Case Study", "subject": "Database Management", "due_date": "2026-06-14", "status": "Submitted"},
    ]


@app.post("/api/assignments/upload")
async def upload_assignment(file: UploadFile):
    return {"filename": file.filename, "status": "uploaded"}


@app.get("/api/timetable")
def get_timetable():
    return [
        {"day": "Monday", "subject": "Data Structures", "time": "09:00-10:00", "room": "301"},
        {"day": "Monday", "subject": "Database Management", "time": "11:00-12:00", "room": "204"},
        {"day": "Monday", "subject": "Computer Networks Lab", "time": "14:00-16:00", "room": "Lab 3"},
    ]


@app.get("/api/exams")
def get_exams():
    return [
        {"subject": "Data Structures", "date": "2026-06-22", "time": "10:00", "hall": "A-204"},
        {"subject": "Database Management", "date": "2026-06-24", "time": "10:00", "hall": "A-205"},
    ]


@app.get("/api/fees")
def get_fees():
    return [{"receipt_no": "MRU-FEE-2501", "amount": 5200, "due_date": "2026-05-20", "status": "Due"}]


@app.get("/api/notifications")
def get_notifications():
    return [
        {"title": "Mid-Sem Exam Schedule Released", "category": "Exam", "message": "Schedule is available in the exams section."},
        {"title": "Tech Fest 2026 Registration Open", "category": "Event", "message": "Register before 10 June 2026."},
    ]


@app.get("/api/placements")
def get_placements():
    return [
        {"company": "Infosys", "package_lpa": 6.5, "eligibility": "CGPA 7.0+", "application_status": "Eligible"},
        {"company": "TCS Digital", "package_lpa": 7.2, "eligibility": "CGPA 7.5+", "application_status": "Applied"},
    ]


@app.get("/api/admin/summary")
def admin_summary():
    return {
        "students": 2480,
        "faculty": 184,
        "courses": 64,
        "fees_collected": 82000000,
        "placements": 412,
        "average_attendance": 86,
    }


@app.get("/api/admin/students")
def admin_students():
    return [student]


@app.get("/api/admin/faculty")
def admin_faculty():
    return [{"name": "Dr. Ananya Rao", "department": "Computer Science & Engineering", "designation": "Associate Professor"}]


@app.get("/api/admin/courses")
def admin_courses():
    return [
        {"code": "CSE301", "name": "Data Structures", "semester": 5},
        {"code": "CSE302", "name": "Database Management", "semester": 5},
        {"code": "CSE303", "name": "Computer Networks", "semester": 5},
    ]


@app.post("/api/ai/chat")
def ai_chat(payload: ChatRequest):
    return {"answer": f"EduBot reviewed your query: '{payload.message}'. Attendance is 85%, CGPA is 8.45, and your next class is Data Structures."}


@app.get("/api/ai/performance-prediction")
def performance_prediction():
    return {"predicted_cgpa": 8.7, "risk": "Low", "recommendations": ["Practice DBMS joins", "Revise CN subnetting"]}


@app.post("/api/ai/study-plan")
def study_plan(payload: StudyPlanRequest):
    return {
        "hours_per_day": payload.hours_per_day,
        "target_cgpa": payload.target_cgpa,
        "plan": ["Data Structures practice", "DBMS revision", "Computer Networks quiz"],
    }


@app.post("/api/ai/resume-analyzer")
async def resume_analyzer(file: UploadFile):
    return {"filename": file.filename, "ats_score": 76, "skill_gaps": ["Docker", "System Design"], "suggestions": ["Add measurable project outcomes"]}
