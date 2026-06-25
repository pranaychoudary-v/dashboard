from pydantic import BaseModel, EmailStr


class LoginRequest(BaseModel):
    role: str
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    role: str


class ChatRequest(BaseModel):
    message: str


class StudyPlanRequest(BaseModel):
    hours_per_day: int = 2
    target_cgpa: float = 9.0
