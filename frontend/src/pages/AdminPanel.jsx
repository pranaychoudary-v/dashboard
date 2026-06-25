import React from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale } from "chart.js";
import { GraduationCap, UsersRound, WalletCards, BriefcaseBusiness } from "lucide-react";

ChartJS.register(BarElement, CategoryScale, LinearScale);

export default function AdminPanel() {
  return (
    <div className="rounded-t-2xl bg-[#fbfbff]/95 p-4 shadow-soft backdrop-blur sm:p-7">
      <h2 className="text-3xl font-black text-navy">Admin Panel</h2>
      <p className="mt-1 font-semibold text-slate-600">Manage students, faculty, courses, attendance, fees, placements, and analytics.</p>
      <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {[["Students", "2,480", UsersRound], ["Faculty", "184", GraduationCap], ["Fees Collected", "₹ 8.2 Cr", WalletCards], ["Placements", "412", BriefcaseBusiness]].map(([label, value, Icon]) => (
          <div key={label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
            <Icon className="text-royal" />
            <p className="mt-4 text-sm font-black uppercase text-slate-500">{label}</p>
            <p className="text-3xl font-black text-navy">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
          <h3 className="mb-4 font-black text-navy">Analytics Dashboard</h3>
          <div className="h-80"><Bar data={{ labels: ["CSE", "ECE", "AIML", "DS", "IT"], datasets: [{ data: [92, 84, 88, 81, 86], backgroundColor: "#5a31ff", borderRadius: 8 }] }} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }} /></div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
          <h3 className="mb-4 font-black text-navy">Management</h3>
          {["Manage students", "Manage faculty", "Manage courses", "Manage attendance", "Manage fees", "Manage placements"].map((item) => <button key={item} className="mb-3 block w-full rounded-xl bg-slate-50 px-4 py-3 text-left font-black text-navy">{item}</button>)}
        </div>
      </div>
    </div>
  );
}
