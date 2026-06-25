from pathlib import Path

import pandas as pd
import streamlit as st


ROOT = Path(__file__).parent
PUBLIC_DIR = ROOT / "frontend" / "public"

student = {
    "name": "Pranay Choudary Vemuri",
    "email": "v.pranaychoudary@gmail.com",
    "roll": "MRU22CSE1048",
    "branch": "Computer Science & Engineering",
    "semester": "Semester 5",
    "year": "B.Tech CSE - 3rd Year",
    "cgpa": 8.45,
    "skills": ["Python", "React", "SQL", "Machine Learning", "Data Structures"],
    "certifications": ["AWS Cloud Foundations", "NPTEL DBMS", "Python for Data Science"],
}

subjects = [
    {"Subject": "Data Structures", "Attendance": 88, "Internal": 27, "External": 64, "Grade": "A", "Risk": "Low"},
    {"Subject": "Database Management", "Attendance": 82, "Internal": 24, "External": 59, "Grade": "B+", "Risk": "Medium"},
    {"Subject": "Computer Networks", "Attendance": 76, "Internal": 23, "External": 57, "Grade": "B+", "Risk": "Medium"},
    {"Subject": "AI & ML", "Attendance": 91, "Internal": 29, "External": 66, "Grade": "A+", "Risk": "Low"},
    {"Subject": "Operating Systems", "Attendance": 79, "Internal": 25, "External": 61, "Grade": "A", "Risk": "Medium"},
]

assignments = [
    {"Title": "Hash Tables Lab Record", "Subject": "Data Structures", "Due": "12 Jun 2026", "Status": "Pending"},
    {"Title": "SQL Normalization Case Study", "Subject": "Database Management", "Due": "14 Jun 2026", "Status": "Submitted"},
    {"Title": "Subnetting Worksheet", "Subject": "Computer Networks", "Due": "16 Jun 2026", "Status": "Pending"},
    {"Title": "Regression Model Notebook", "Subject": "AI & ML", "Due": "19 Jun 2026", "Status": "Reviewed"},
]

schedule = [
    {"Time": "09:00 AM - 10:00 AM", "Class": "Data Structures", "Room": "Room 301"},
    {"Time": "11:00 AM - 12:00 PM", "Class": "Database Management", "Room": "Room 204"},
    {"Time": "02:00 PM - 04:00 PM", "Class": "Computer Networks Lab", "Room": "Lab 3"},
]

announcements = [
    {"Title": "Mid-Sem Exam Schedule Released", "When": "2 hours ago"},
    {"Title": "Tech Fest 2026 Registration Open", "When": "1 day ago"},
    {"Title": "Important: Attendance Policy Update", "When": "2 days ago"},
    {"Title": "Webinar on AI & ML", "When": "3 days ago"},
]

fees = [
    {"Receipt": "MRU-FEE-2501", "Amount": "INR 52,000", "Date": "20 May 2026", "Status": "Due"},
    {"Receipt": "MRU-FEE-2402", "Amount": "INR 48,000", "Date": "18 Dec 2025", "Status": "Paid"},
    {"Receipt": "MRU-FEE-2401", "Amount": "INR 48,000", "Date": "08 Jun 2025", "Status": "Paid"},
]

placements = [
    {"Company": "Infosys", "Package": "6.5 LPA", "Eligibility": "CGPA 7.0+", "Status": "Eligible"},
    {"Company": "TCS Digital", "Package": "7.2 LPA", "Eligibility": "CGPA 7.5+", "Status": "Applied"},
    {"Company": "Accenture", "Package": "5.8 LPA", "Eligibility": "No active backlogs", "Status": "Eligible"},
]


st.set_page_config(
    page_title="MRU AI College Dashboard",
    page_icon="MRU",
    layout="wide",
    initial_sidebar_state="expanded",
)

st.markdown(
    """
    <style>
      .block-container { padding-top: 1.4rem; }
      [data-testid="stMetricValue"] { font-size: 1.8rem; }
      .hero {
        border: 1px solid #dbe4ef;
        border-radius: 8px;
        padding: 1.25rem;
        background: linear-gradient(135deg, #f8fbff 0%, #eef7f0 100%);
      }
      .small-muted { color: #64748b; font-size: 0.92rem; }
    </style>
    """,
    unsafe_allow_html=True,
)


def show_candidate_strip():
    images = sorted((PUBLIC_DIR / "mru-candidates").glob("candidate-*")) if (PUBLIC_DIR / "mru-candidates").exists() else []
    if not images:
        return

    st.subheader("Campus Candidates")
    cols = st.columns(5)
    for index, image_path in enumerate(images[:10]):
        with cols[index % 5]:
            st.image(str(image_path), use_container_width=True)


def show_dashboard():
    subjects_df = pd.DataFrame(subjects)

    st.markdown(
        f"""
        <div class="hero">
          <h1 style="margin:0;">MRU AI College Dashboard</h1>
          <p class="small-muted" style="margin:0.4rem 0 0;">
            {student["name"]} · {student["roll"]} · {student["branch"]}
          </p>
        </div>
        """,
        unsafe_allow_html=True,
    )

    st.write("")
    metric_cols = st.columns(4)
    metric_cols[0].metric("CGPA", f'{student["cgpa"]:.2f}', "+0.12")
    metric_cols[1].metric("Average Attendance", f'{subjects_df["Attendance"].mean():.0f}%', "+3%")
    metric_cols[2].metric("Pending Assignments", "2", "-1")
    metric_cols[3].metric("Placement Status", "Eligible", "3 drives")

    left, right = st.columns([1.35, 1])
    with left:
        st.subheader("Academic Performance")
        chart_df = subjects_df.set_index("Subject")[["Internal", "External"]]
        st.bar_chart(chart_df)

        st.subheader("Subject Overview")
        st.dataframe(subjects_df, use_container_width=True, hide_index=True)

    with right:
        st.subheader("Attendance")
        st.line_chart(subjects_df.set_index("Subject")["Attendance"])

        st.subheader("Today")
        st.dataframe(pd.DataFrame(schedule), use_container_width=True, hide_index=True)

    show_candidate_strip()


def show_student_profile():
    st.title("My Profile")
    left, right = st.columns([1, 2])

    with left:
        image_path = PUBLIC_DIR / "login-bg.png"
        if image_path.exists():
            st.image(str(image_path), use_container_width=True)

    with right:
        st.subheader(student["name"])
        st.write(student["email"])
        st.write(student["year"])
        st.write(student["semester"])
        st.write(student["branch"])

        st.write("Skills")
        st.write(", ".join(student["skills"]))

        st.write("Certifications")
        st.write(", ".join(student["certifications"]))


def show_ai_tools():
    st.title("AI Tools")
    tab_chat, tab_predict, tab_plan = st.tabs(["Chatbot", "Performance Predictor", "Study Planner"])

    with tab_chat:
        question = st.text_input("Ask the college assistant")
        if question:
            st.info("Demo response: focus on attendance, pending assignments, and revision plans for this week.")

    with tab_predict:
        attendance_score = st.slider("Attendance", 0, 100, 82)
        assignment_score = st.slider("Assignment completion", 0, 100, 75)
        internal_score = st.slider("Internal marks", 0, 30, 25)
        projected = (attendance_score * 0.2) + (assignment_score * 0.25) + ((internal_score / 30) * 100 * 0.55)
        st.metric("Projected readiness", f"{projected:.0f}%")

    with tab_plan:
        hours = st.number_input("Available study hours this week", min_value=1, max_value=60, value=12)
        weak_subject = st.selectbox("Priority subject", [item["Subject"] for item in subjects])
        st.success(f"Plan: reserve {max(2, hours // 3)} focused hours for {weak_subject} and review two past papers.")


def show_admin():
    st.title("Admin Panel")
    cols = st.columns(3)
    cols[0].metric("Students", "1,248")
    cols[1].metric("Faculty", "86")
    cols[2].metric("Open Notifications", "4")

    st.subheader("Announcements")
    st.dataframe(pd.DataFrame(announcements), use_container_width=True, hide_index=True)

    st.subheader("Placements")
    st.dataframe(pd.DataFrame(placements), use_container_width=True, hide_index=True)


def show_records(title, rows):
    st.title(title)
    st.dataframe(pd.DataFrame(rows), use_container_width=True, hide_index=True)


with st.sidebar:
    st.title("MRU Dashboard")
    page = st.radio(
        "Navigate",
        [
            "Dashboard",
            "My Profile",
            "Attendance",
            "Marks & Grades",
            "Assignments",
            "Timetable",
            "Fees",
            "Notifications",
            "AI Tools",
            "Placement Dashboard",
            "Admin Panel",
        ],
    )

if page == "Dashboard":
    show_dashboard()
elif page == "My Profile":
    show_student_profile()
elif page == "Attendance":
    show_records("Attendance", [{"Subject": row["Subject"], "Attendance": f'{row["Attendance"]}%', "Risk": row["Risk"]} for row in subjects])
elif page == "Marks & Grades":
    show_records("Marks & Grades", subjects)
elif page == "Assignments":
    show_records("Assignments", assignments)
elif page == "Timetable":
    show_records("Timetable", schedule)
elif page == "Fees":
    show_records("Fees", fees)
elif page == "Notifications":
    show_records("Notifications", announcements)
elif page == "AI Tools":
    show_ai_tools()
elif page == "Placement Dashboard":
    show_records("Placement Dashboard", placements)
else:
    show_admin()
