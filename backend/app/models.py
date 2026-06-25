from sqlalchemy import Column, Date, DateTime, Float, ForeignKey, Integer, String, Text, Time
from sqlalchemy.sql import func

from .database import Base


class Student(Base):
    __tablename__ = "students"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(120), nullable=False)
    email = Column(String(160), unique=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    roll_number = Column(String(40), unique=True, nullable=False)
    branch = Column(String(120), nullable=False)
    semester = Column(Integer, nullable=False)
    cgpa = Column(Float, default=0)
    skills = Column(Text)
    certifications = Column(Text)
    created_at = Column(DateTime, server_default=func.now())


class Faculty(Base):
    __tablename__ = "faculty"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(120), nullable=False)
    email = Column(String(160), unique=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    department = Column(String(120), nullable=False)
    designation = Column(String(120), nullable=False)


class Attendance(Base):
    __tablename__ = "attendance"
    id = Column(Integer, primary_key=True)
    student_id = Column(Integer, ForeignKey("students.id"))
    subject = Column(String(120), nullable=False)
    month = Column(String(20), nullable=False)
    percentage = Column(Float, nullable=False)
    risk_level = Column(String(30), nullable=False)


class Mark(Base):
    __tablename__ = "marks"
    id = Column(Integer, primary_key=True)
    student_id = Column(Integer, ForeignKey("students.id"))
    subject = Column(String(120), nullable=False)
    internal_marks = Column(Float, nullable=False)
    external_marks = Column(Float, nullable=False)
    sgpa = Column(Float, nullable=False)
    cgpa = Column(Float, nullable=False)
    grade = Column(String(5), nullable=False)


class Assignment(Base):
    __tablename__ = "assignments"
    id = Column(Integer, primary_key=True)
    student_id = Column(Integer, ForeignKey("students.id"))
    subject = Column(String(120), nullable=False)
    title = Column(String(180), nullable=False)
    due_date = Column(Date, nullable=False)
    status = Column(String(40), nullable=False)
    file_url = Column(String(255))


class Timetable(Base):
    __tablename__ = "timetable"
    id = Column(Integer, primary_key=True)
    branch = Column(String(120), nullable=False)
    semester = Column(Integer, nullable=False)
    day = Column(String(20), nullable=False)
    subject = Column(String(120), nullable=False)
    start_time = Column(Time, nullable=False)
    end_time = Column(Time, nullable=False)
    room = Column(String(40), nullable=False)


class Exam(Base):
    __tablename__ = "exams"
    id = Column(Integer, primary_key=True)
    branch = Column(String(120), nullable=False)
    semester = Column(Integer, nullable=False)
    subject = Column(String(120), nullable=False)
    exam_date = Column(Date, nullable=False)
    start_time = Column(Time, nullable=False)
    hall = Column(String(40), nullable=False)
    result_status = Column(String(40), default="Upcoming")


class Fee(Base):
    __tablename__ = "fees"
    id = Column(Integer, primary_key=True)
    student_id = Column(Integer, ForeignKey("students.id"))
    receipt_no = Column(String(80), nullable=False)
    amount = Column(Float, nullable=False)
    due_date = Column(Date)
    paid_date = Column(Date)
    status = Column(String(40), nullable=False)


class Notification(Base):
    __tablename__ = "notifications"
    id = Column(Integer, primary_key=True)
    title = Column(String(180), nullable=False)
    category = Column(String(60), nullable=False)
    message = Column(Text, nullable=False)
    created_at = Column(DateTime, server_default=func.now())


class Placement(Base):
    __tablename__ = "placements"
    id = Column(Integer, primary_key=True)
    company = Column(String(140), nullable=False)
    package_lpa = Column(Float, nullable=False)
    eligibility = Column(String(180), nullable=False)
    application_status = Column(String(60), nullable=False)
