import {
  Bell,
  Bot,
  BriefcaseBusiness,
  CalendarDays,
  ClipboardCheck,
  CreditCard,
  FileBadge,
  FileText,
  GraduationCap,
  LayoutDashboard,
  LibraryBig,
  LineChart,
  Mic,
  NotebookTabs,
  ReceiptText,
  School,
  UserRound,
  UsersRound
} from "lucide-react";
import avatarSrc from "../assets/profile-avatar.svg";

export const menuSections = [
  {
    label: "Student",
    items: [
      { title: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
      { title: "My Profile", path: "/profile", icon: UserRound },
      { title: "Attendance", path: "/attendance", icon: CalendarDays },
      { title: "Marks & Grades", path: "/marks", icon: NotebookTabs },
      { title: "Assignments", path: "/assignments", icon: FileText },
      { title: "Timetable", path: "/timetable", icon: CalendarDays },
      { title: "Exams", path: "/exams", icon: ClipboardCheck },
      { title: "Fees", path: "/fees", icon: CreditCard },
      { title: "Study Materials", path: "/materials", icon: LibraryBig },
      { title: "Notifications", path: "/notifications", icon: Bell }
    ]
  },
  {
    label: "AI Tools",
    items: [
      { title: "AI Chatbot", path: "/ai-chatbot", icon: Bot, type: "ai" },
      { title: "Performance Predictor", path: "/performance-predictor", icon: LineChart, type: "ai" },
      { title: "Study Planner", path: "/study-planner", icon: GraduationCap, type: "ai" },
      { title: "Resume Analyzer", path: "/resume-analyzer", icon: FileBadge, type: "ai" },
      { title: "Career Guidance", path: "/career-guidance", icon: BriefcaseBusiness, type: "ai" },
      { title: "AI Voice Assistant", path: "/voice-assistant", icon: Mic, type: "ai" },
      { title: "AI Interview Simulator", path: "/interview-simulator", icon: UsersRound, type: "ai" },
      { title: "Placement Dashboard", path: "/placements", icon: School }
    ]
  },
  {
    label: "Admin Panel",
    items: [{ title: "Admin Panel", path: "/admin", icon: UsersRound }]
  }
];

export const pages = menuSections.flatMap((section) =>
  section.items.filter((item) => item.path !== "/dashboard" && item.path !== "/admin")
);

export const student = {
  name: "Pranay Choudary Vemuri",
  email: "v.pranaychoudary@gmail.com",
  avatar: avatarSrc,
  roll: "MRU22CSE1048",
  branch: "Computer Science & Engineering",
  semester: "Semester 5",
  year: "B.Tech CSE - 3rd Year",
  cgpa: "8.45",
  skills: ["Python", "React", "SQL", "Machine Learning", "Data Structures"],
  certifications: ["AWS Cloud Foundations", "NPTEL DBMS", "Python for Data Science"]
};

export const subjects = [
  { name: "Data Structures", attendance: 88, internal: 27, external: 64, grade: "A", risk: "Low" },
  { name: "Database Management", attendance: 82, internal: 24, external: 59, grade: "B+", risk: "Medium" },
  { name: "Computer Networks", attendance: 76, internal: 23, external: 57, grade: "B+", risk: "Medium" },
  { name: "AI & ML", attendance: 91, internal: 29, external: 66, grade: "A+", risk: "Low" },
  { name: "Operating Systems", attendance: 79, internal: 25, external: 61, grade: "A", risk: "Medium" }
];

export const assignments = [
  { title: "Hash Tables Lab Record", subject: "Data Structures", due: "12 Jun 2026", status: "Pending" },
  { title: "SQL Normalization Case Study", subject: "Database Management", due: "14 Jun 2026", status: "Submitted" },
  { title: "Subnetting Worksheet", subject: "Computer Networks", due: "16 Jun 2026", status: "Pending" },
  { title: "Regression Model Notebook", subject: "AI & ML", due: "19 Jun 2026", status: "Reviewed" }
];

export const schedule = [
  { time: "09:00 AM - 10:00 AM", title: "Data Structures", room: "Room 301" },
  { time: "11:00 AM - 12:00 PM", title: "Database Management", room: "Room 204" },
  { time: "02:00 PM - 04:00 PM", title: "Computer Networks Lab", room: "Lab 3" }
];

export const announcements = [
  { title: "Mid-Sem Exam Schedule Released", time: "2 hours ago" },
  { title: "Tech Fest 2026 Registration Open", time: "1 day ago" },
  { title: "Important: Attendance Policy Update", time: "2 days ago" },
  { title: "Webinar on AI & ML", time: "3 days ago" }
];

export const fees = [
  { receipt: "MRU-FEE-2501", amount: "₹ 52,000", date: "20 May 2026", status: "Due" },
  { receipt: "MRU-FEE-2402", amount: "₹ 48,000", date: "18 Dec 2025", status: "Paid" },
  { receipt: "MRU-FEE-2401", amount: "₹ 48,000", date: "08 Jun 2025", status: "Paid" }
];

export const exams = [
  { subject: "Data Structures", date: "22 Jun 2026", time: "10:00 AM", room: "Block A-204" },
  { subject: "Database Management", date: "24 Jun 2026", time: "10:00 AM", room: "Block A-205" },
  { subject: "Computer Networks", date: "26 Jun 2026", time: "02:00 PM", room: "Block B-110" }
];

export const placements = [
  { company: "Infosys", package: "6.5 LPA", eligibility: "CGPA 7.0+", status: "Eligible" },
  { company: "TCS Digital", package: "7.2 LPA", eligibility: "CGPA 7.5+", status: "Applied" },
  { company: "Accenture", package: "5.8 LPA", eligibility: "No active backlogs", status: "Eligible" }
];
