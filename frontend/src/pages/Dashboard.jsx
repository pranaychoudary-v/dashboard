import React from "react";
import {
  ArrowRight,
  BookOpen,
  Bot,
  CalendarDays,
  CreditCard,
  FileText,
  GraduationCap,
  Megaphone,
  NotebookTabs,
  ReceiptText,
  UserRound
} from "lucide-react";
import { Line } from "react-chartjs-2";
import {
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip
} from "chart.js";
import { motion } from "framer-motion";
import { announcements, schedule, student } from "../data/pages.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

const chartData = {
  labels: ["Dec", "Jan", "Feb", "Mar", "Apr", "May"],
  datasets: [
    {
      label: "CGPA",
      data: [6.5, 6.7, 6.8, 8.7, 8.9, 8.8],
      borderColor: "#5a31ff",
      backgroundColor: "#5a31ff",
      tension: 0.42,
      yAxisID: "y1"
    },
    {
      label: "Attendance",
      data: [35, 48, 46, 55, 63, 70],
      borderColor: "#14b886",
      backgroundColor: "#14b886",
      tension: 0.42,
      yAxisID: "y"
    }
  ]
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { position: "top", align: "end", labels: { usePointStyle: true, boxWidth: 8 } } },
  scales: {
    y: { min: 0, max: 100, ticks: { callback: (value) => `${value}%` }, grid: { color: "#e8e7f5" } },
    y1: { min: 0, max: 10, position: "right", grid: { drawOnChartArea: false } },
    x: { grid: { display: false } }
  }
};

const stats = [
  { title: "Attendance", value: "85%", note: "Good", action: "View Details", icon: "ring", color: "emerald" },
  { title: "CGPA", value: "8.45", note: "Good Standing", action: "View Progress", icon: GraduationCap, color: "purple" },
  { title: "Assignments", value: "3", note: "Pending", action: "View All", icon: FileText, color: "orange" },
  { title: "Upcoming Exams", value: "2", note: "This Month", action: "View Schedule", icon: CalendarDays, color: "blue" },
  { title: "Fees Due", value: "₹ 5,200", note: "Due on 20 May 2026", action: "Pay Now", icon: CreditCard, color: "red" }
];

const recommendations = [
  { title: "Data Structures", level: "High", text: "Practice more problems", color: "emerald", icon: NotebookTabs },
  { title: "Database Management", level: "Medium", text: "Review weak topics", color: "orange", icon: GraduationCap },
  { title: "Computer Networks", level: "Low", text: "Good job! Keep it up.", color: "purple", icon: UserRound }
];

function Card({ children, className = "" }) {
  return <div className={`rounded-2xl border border-slate-200/70 bg-white/95 shadow-soft ${className}`}>{children}</div>;
}

export default function Dashboard() {
  return (
    <div className="relative rounded-t-2xl bg-[#fbfbff]/95 p-4 shadow-soft backdrop-blur sm:p-6 lg:p-7">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-black text-navy sm:text-3xl">Welcome back, {student.name.split(" ")[0]}! 👋</h2>
          <p className="mt-2 font-semibold text-slate-600">Here's what's happening with your academics today.</p>
        </div>
        <select className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-navy shadow-sm">
          <option>Semester 5 (Current)</option>
          <option>Semester 4</option>
          <option>Semester 3</option>
        </select>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div key={stat.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
              <Card className="h-full p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-black text-navy">{stat.title}</p>
                    <p className="mt-3 text-3xl font-black text-navy">{stat.value}</p>
                    <p className={`mt-2 text-sm font-bold ${stat.color === "emerald" ? "text-emerald-600" : "text-slate-700"}`}>{stat.note}</p>
                  </div>
                  {stat.icon === "ring" ? (
                    <div className="h-16 w-16 rounded-full border-[7px] border-emerald-400 border-l-slate-100" />
                  ) : (
                    <div className={`grid h-16 w-16 place-items-center rounded-full bg-${stat.color}-100 text-${stat.color}-600`}>
                      <Icon size={31} />
                    </div>
                  )}
                </div>
                <a href="#" className="mt-5 flex items-center gap-2 text-sm font-black text-royal">
                  {stat.action} <ArrowRight size={16} />
                </a>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.55fr_1fr_1.25fr]">
        <Card className="p-6">
          <p className="font-black text-navy">Academic Overview</p>
          <div className="mt-4 h-[260px]">
            <Line data={chartData} options={chartOptions} />
          </div>
        </Card>

        <Card className="p-6 text-center">
          <div className="mb-4 flex items-center gap-3 text-left">
            <Bot className="text-royal" />
            <div>
              <p className="font-black text-navy">AI Performance Prediction</p>
              <p className="mt-1 text-sm font-semibold text-slate-600">Based on your current performance</p>
            </div>
          </div>
          <div className="mx-auto mt-2 grid h-40 w-40 place-items-center rounded-full border-[8px] border-emerald-400 border-b-slate-200">
            <div>
              <p className="text-4xl font-black text-navy">8.7</p>
              <p className="font-bold text-navy">Predicted CGPA</p>
            </div>
          </div>
          <div className="mt-5 border-y border-slate-200 py-4">
            <p className="font-black text-emerald-600">High Performance</p>
            <p className="mt-2 text-sm font-semibold text-slate-700">Keep up the great work! You're on track to achieve excellent results.</p>
          </div>
          <a href="/performance-predictor" className="mt-4 flex items-center gap-2 text-sm font-black text-royal">
            View Prediction Details <ArrowRight size={16} />
          </a>
        </Card>

        <Card className="p-6">
          <div className="mb-4 flex items-center gap-3">
            <GraduationCap className="text-royal" />
            <div>
              <p className="font-black text-navy">AI Study Recommendation</p>
              <p className="mt-1 text-sm font-semibold text-slate-600">Focus more on these subjects to improve your performance.</p>
            </div>
          </div>
          <div className="space-y-2">
            {recommendations.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-center gap-4 rounded-xl bg-[#f0edff] p-3">
                  <div className={`grid h-11 w-11 place-items-center rounded-lg bg-${item.color}-100 text-${item.color}-600`}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="font-black text-navy">{item.title}</p>
                    <p className="text-sm font-semibold text-navy">Focus Level: {item.level}</p>
                    <p className="text-sm font-semibold text-slate-600">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <a href="/study-planner" className="mt-4 flex h-10 items-center justify-center gap-2 rounded-lg border border-royal text-sm font-black text-royal">
            View Study Plan <ArrowRight size={16} />
          </a>
        </Card>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.1fr_1.1fr_1fr]">
        <Card className="p-6">
          <p className="font-black text-navy">Today's Schedule</p>
          <div className="mt-5 space-y-4">
            {schedule.map((item, index) => (
              <div key={item.title} className="flex items-center gap-4">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-purple-100 text-royal">
                  {index === 2 ? <GraduationCap size={20} /> : <BookOpen size={20} />}
                </div>
                <p className="flex-1 font-bold text-navy">{item.title}</p>
                <p className="text-right text-sm font-semibold text-navy">{item.time}<br />{item.room}</p>
              </div>
            ))}
          </div>
          <a href="/timetable" className="mt-5 flex items-center gap-2 text-sm font-black text-royal">View Full Timetable <ArrowRight size={16} /></a>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <Megaphone className="text-navy" />
            <p className="font-black text-navy">Recent Announcements</p>
          </div>
          <div className="mt-4 divide-y divide-slate-200">
            {announcements.map((item) => (
              <div key={item.title} className="flex items-center gap-3 py-3">
                <span className="text-orange-500">✦</span>
                <p className="flex-1 font-bold text-navy">{item.title}</p>
                <p className="text-sm font-semibold text-slate-500">{item.time}</p>
              </div>
            ))}
          </div>
          <a href="/notifications" className="mt-3 flex items-center gap-2 text-sm font-black text-royal">View All Announcements <ArrowRight size={16} /></a>
        </Card>

        <Card className="p-6">
          <p className="mb-4 flex items-center gap-2 font-black text-navy"><span className="text-orange-500">⚡</span> Quick Actions</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              ["Download Hall Ticket", ReceiptText, "purple"],
              ["View Marks", NotebookTabs, "emerald"],
              ["Pay Fees", CreditCard, "orange"],
              ["Library Portal", BookOpen, "blue"],
              ["Submit Assignment", FileText, "purple"],
              ["Contact Faculty", UserRound, "blue"]
            ].map(([label, Icon, color]) => (
              <a key={label} href="#" className={`grid min-h-20 place-items-center rounded-xl bg-${color}-50 p-3 text-center text-xs font-black text-navy transition hover:-translate-y-1 hover:shadow-soft`}>
                <Icon className={`text-${color}-600`} size={24} />
                <span>{label}</span>
              </a>
            ))}
          </div>
        </Card>
      </div>
      <footer className="mt-5 flex flex-col gap-2 text-center text-sm font-semibold text-slate-600 sm:flex-row sm:justify-between">
        <span>© 2026 Malla Reddy University. All Rights Reserved.</span>
        <span className="font-black text-royal">Think Innovate - Think Malla Reddy</span>
      </footer>
    </div>
  );
}
