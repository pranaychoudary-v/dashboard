import React from "react";
import { motion } from "framer-motion";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import { ArcElement, BarElement, CategoryScale, LinearScale, PointElement, LineElement } from "chart.js";
import { Chart as ChartJS } from "chart.js";
import { Download, Edit3, Upload, CheckCircle2, AlertTriangle } from "lucide-react";
import { assignments, announcements, exams, fees, placements, schedule, student, subjects } from "../data/pages.js";

ChartJS.register(BarElement, ArcElement, CategoryScale, LinearScale, PointElement, LineElement);

const pageCopy = {
  "/profile": "Manage your academic identity, skills, certifications, and editable student details.",
  "/attendance": "Track subject-wise attendance, monthly trends, and AI risk predictions.",
  "/marks": "Review internal marks, external marks, SGPA, CGPA, and performance charts.",
  "/assignments": "Monitor due dates, submission status, and upload assignment files.",
  "/timetable": "See weekly classes, daily sessions, and classroom details.",
  "/exams": "View upcoming exams, hall ticket access, and result information.",
  "/fees": "Check fee status, payment history, and receipt downloads.",
  "/materials": "Access notes, PDFs, videos, and subject-wise learning resources.",
  "/notifications": "Read college announcements, events, placement alerts, and updates.",
  "/placements": "Track company eligibility, placement statistics, and applications."
};

export default function DetailPage({ page }) {
  const Icon = page.icon;
  return (
    <div className="rounded-t-2xl bg-[#fbfbff]/95 p-4 shadow-soft backdrop-blur sm:p-7">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-royal text-white shadow-soft">
            <Icon size={28} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-navy sm:text-3xl">{page.title}</h2>
            <p className="mt-1 font-semibold text-slate-600">{pageCopy[page.path]}</p>
          </div>
        </div>
        <button className="flex h-11 items-center justify-center gap-2 rounded-xl bg-royal px-5 font-black text-white shadow-soft">
          <Download size={18} /> Export
        </button>
      </div>
      {renderPage(page.path)}
    </div>
  );
}

function Panel({ title, children, action }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="font-black text-navy">{title}</h3>
        {action}
      </div>
      {children}
    </motion.section>
  );
}

function renderPage(path) {
  if (path === "/profile") return <Profile />;
  if (path === "/attendance") return <Attendance />;
  if (path === "/marks") return <Marks />;
  if (path === "/assignments") return <Assignments />;
  if (path === "/timetable") return <Timetable />;
  if (path === "/exams") return <Exams />;
  if (path === "/fees") return <Fees />;
  if (path === "/materials") return <Materials />;
  if (path === "/notifications") return <Notifications />;
  if (path === "/placements") return <Placements />;
  return null;
}

function Profile() {
  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_1.2fr]">
      <Panel title="Student Details" action={<button className="icon-btn"><Edit3 size={18} /> Edit Profile</button>}>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ["Name", student.name],
            ["Roll Number", student.roll],
            ["Branch", student.branch],
            ["Semester", student.semester],
            ["CGPA", student.cgpa],
            ["Email", student.email]
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs font-black uppercase text-slate-500">{label}</p>
              <p className="mt-1 font-black text-navy">{value}</p>
            </div>
          ))}
        </div>
      </Panel>
      <Panel title="Skills & Certifications">
        <div className="mb-5 flex flex-wrap gap-2">{student.skills.map((skill) => <span key={skill} className="pill">{skill}</span>)}</div>
        <div className="space-y-3">{student.certifications.map((cert) => <Row key={cert} title={cert} meta="Verified" status="Completed" />)}</div>
      </Panel>
    </div>
  );
}

function Attendance() {
  return (
    <div className="grid gap-5 xl:grid-cols-[1.2fr_1fr]">
      <Panel title="Subject-wise Attendance">
        <div className="space-y-4">{subjects.map((s) => <Progress key={s.name} label={s.name} value={s.attendance} meta={`Risk: ${s.risk}`} />)}</div>
      </Panel>
      <Panel title="Monthly Attendance Chart">
        <div className="h-72"><Bar data={barData("Attendance %", subjects.map((s) => s.attendance), "#14b886")} options={simpleChart} /></div>
      </Panel>
      <Panel title="AI Attendance Risk Prediction">
        <div className="grid gap-4 sm:grid-cols-3">{subjects.slice(0, 3).map((s) => <Risk key={s.name} subject={s.name} risk={s.risk} />)}</div>
      </Panel>
    </div>
  );
}

function Marks() {
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <Panel title="Internal & External Marks">
        <Table headers={["Subject", "Internal", "External", "Grade"]} rows={subjects.map((s) => [s.name, s.internal, s.external, s.grade])} />
      </Panel>
      <Panel title="Performance Charts">
        <div className="h-72"><Line data={lineData} options={simpleChart} /></div>
      </Panel>
      <Panel title="SGPA / CGPA Summary">
        <div className="grid gap-4 sm:grid-cols-3">{["SGPA 8.62", "CGPA 8.45", "Rank 18/240"].map((x) => <Metric key={x} value={x} />)}</div>
      </Panel>
    </div>
  );
}

function Assignments() {
  return (
    <Panel title="Assignment List" action={<button className="icon-btn"><Upload size={18} /> Upload</button>}>
      <div className="space-y-3">{assignments.map((a) => <Row key={a.title} title={a.title} meta={`${a.subject} • Due ${a.due}`} status={a.status} />)}</div>
    </Panel>
  );
}

function Timetable() {
  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_1.3fr]">
      <Panel title="Today's Schedule">{schedule.map((item) => <Row key={item.title} title={item.title} meta={`${item.time} • ${item.room}`} status="Class" />)}</Panel>
      <Panel title="Weekly Timetable">
        <div className="grid gap-3 md:grid-cols-5">{["Mon", "Tue", "Wed", "Thu", "Fri"].map((day) => <div key={day} className="rounded-xl bg-slate-50 p-4"><p className="font-black text-navy">{day}</p><p className="mt-3 text-sm font-semibold text-slate-600">3 classes<br />1 lab</p></div>)}</div>
      </Panel>
    </div>
  );
}

function Exams() {
  return (
    <Panel title="Upcoming Exams" action={<button className="icon-btn"><Download size={18} /> Hall Ticket</button>}>
      <Table headers={["Subject", "Date", "Time", "Room"]} rows={exams.map((e) => [e.subject, e.date, e.time, e.room])} />
    </Panel>
  );
}

function Fees() {
  return (
    <div className="grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
      <Panel title="Fee Status"><Metric value="₹ 5,200 Due" /><p className="mt-4 font-semibold text-slate-600">Last date: 20 May 2026</p><button className="mt-5 rounded-xl bg-royal px-5 py-3 font-black text-white">Pay Now</button></Panel>
      <Panel title="Payment History"><Table headers={["Receipt", "Amount", "Date", "Status"]} rows={fees.map((f) => [f.receipt, f.amount, f.date, f.status])} /></Panel>
    </div>
  );
}

function Materials() {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {subjects.slice(0, 5).map((s) => <Panel key={s.name} title={s.name}><Row title="Lecture Notes PDF" meta="Updated this week" status="PDF" /><Row title="Recorded Session" meta="42 minutes" status="Video" /><Row title="Practice Set" meta="15 problems" status="Notes" /></Panel>)}
    </div>
  );
}

function Notifications() {
  return <Panel title="Announcements & Events">{announcements.map((n) => <Row key={n.title} title={n.title} meta={n.time} status="New" />)}</Panel>;
}

function Placements() {
  return (
    <div className="grid gap-5 xl:grid-cols-[1.3fr_0.7fr]">
      <Panel title="Company Eligibility"><Table headers={["Company", "Package", "Eligibility", "Status"]} rows={placements.map((p) => [p.company, p.package, p.eligibility, p.status])} /></Panel>
      <Panel title="Placement Statistics"><div className="h-64"><Doughnut data={{ labels: ["Eligible", "Applied", "Selected"], datasets: [{ data: [12, 6, 2], backgroundColor: ["#14b886", "#5a31ff", "#ff9f1c"] }] }} /></div></Panel>
    </div>
  );
}

function Row({ title, meta, status }) {
  return <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4"><CheckCircle2 className="text-emerald-500" size={20} /><div className="flex-1"><p className="font-black text-navy">{title}</p><p className="text-sm font-semibold text-slate-600">{meta}</p></div><span className="rounded-full bg-white px-3 py-1 text-xs font-black text-royal">{status}</span></div>;
}

function Progress({ label, value, meta }) {
  return <div><div className="mb-2 flex justify-between font-bold text-navy"><span>{label}</span><span>{value}%</span></div><div className="h-3 rounded-full bg-slate-100"><div className="h-3 rounded-full bg-emerald-500" style={{ width: `${value}%` }} /></div><p className="mt-1 text-sm font-semibold text-slate-500">{meta}</p></div>;
}

function Risk({ subject, risk }) {
  return <div className="rounded-xl bg-orange-50 p-4"><AlertTriangle className="text-orange-500" /><p className="mt-3 font-black text-navy">{subject}</p><p className="font-bold text-orange-600">{risk} Risk</p></div>;
}

function Metric({ value }) {
  return <div className="rounded-xl bg-gradient-to-br from-purple-50 to-emerald-50 p-5 text-center text-2xl font-black text-navy">{value}</div>;
}

function Table({ headers, rows }) {
  return <div className="overflow-x-auto"><table className="w-full min-w-[640px] text-left"><thead><tr>{headers.map((h) => <th key={h} className="border-b border-slate-200 px-4 py-3 text-sm uppercase text-slate-500">{h}</th>)}</tr></thead><tbody>{rows.map((row) => <tr key={row.join("-")} className="border-b border-slate-100">{row.map((cell) => <td key={cell} className="px-4 py-4 font-bold text-navy">{cell}</td>)}</tr>)}</tbody></table></div>;
}

const simpleChart = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } };
const barData = (label, data, color) => ({ labels: subjects.map((s) => s.name.split(" ")[0]), datasets: [{ label, data, backgroundColor: color, borderRadius: 8 }] });
const lineData = { labels: ["Sem 1", "Sem 2", "Sem 3", "Sem 4", "Sem 5"], datasets: [{ label: "SGPA", data: [7.8, 8.1, 8.25, 8.35, 8.62], borderColor: "#5a31ff", backgroundColor: "#5a31ff", tension: 0.4 }] };
