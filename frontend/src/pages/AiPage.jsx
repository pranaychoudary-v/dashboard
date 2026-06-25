import React from "react";
import { motion } from "framer-motion";
import { Bot, Mic, Send, Upload, Wand2 } from "lucide-react";
import { student } from "../data/pages.js";

const aiContent = {
  "/ai-chatbot": ["College Assistant Chatbot", "Ask about attendance, marks, timetable, fees, exams, or placement updates."],
  "/performance-predictor": ["CGPA Performance Predictor", "Predict CGPA, academic risk, and next-semester performance using current trends."],
  "/study-planner": ["Personalized Study Planner", "Generate daily and weekly goals aligned to subjects, weak areas, and exam dates."],
  "/resume-analyzer": ["ATS Resume Analyzer", "Upload a PDF resume to calculate ATS score, skill gaps, and improvements."],
  "/career-guidance": ["Career Guidance", "Explore career paths, skill roadmaps, and placement readiness scores."],
  "/voice-assistant": ["AI Voice Assistant", "Use voice input and listen to voice responses for college-related questions."],
  "/interview-simulator": ["AI Interview Simulator", "Practice mock technical interviews and receive score-based feedback."]
};

export default function AiPage({ page }) {
  const [title, subtitle] = aiContent[page.path] || [page.title, "AI-powered academic support."];
  const Icon = page.icon;
  return (
    <div className="rounded-t-2xl bg-[#fbfbff]/95 p-4 shadow-soft backdrop-blur sm:p-7">
      <div className="mb-6 flex items-center gap-4">
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-royal text-white shadow-soft"><Icon size={28} /></div>
        <div>
          <h2 className="text-2xl font-black text-navy sm:text-3xl">{title}</h2>
          <p className="mt-1 font-semibold text-slate-600">{subtitle}</p>
        </div>
      </div>
      <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
          <div className="h-[420px] overflow-y-auto rounded-2xl bg-slate-50 p-4">
            <Bubble who="EduBot" text={`Hello ${student.name.split(" ")[0]}, I can help you with attendance, marks, timetable, study plans, resume review, and placement readiness.`} />
            <Bubble who="You" text="Predict my CGPA and suggest what I should focus on this week." right />
            <Bubble who="EduBot" text="Your predicted CGPA is 8.7. Focus on Database Management normalization, Computer Networks subnetting, and two Data Structures practice sets." />
          </div>
          <div className="mt-4 flex gap-3">
            <button className="grid h-12 w-12 place-items-center rounded-xl bg-purple-50 text-royal"><Mic size={20} /></button>
            <input className="h-12 flex-1 rounded-xl border border-slate-200 px-4 font-semibold outline-none focus:border-royal" placeholder="Ask EduBot anything..." />
            <button className="grid h-12 w-12 place-items-center rounded-xl bg-royal text-white"><Send size={20} /></button>
          </div>
        </motion.section>
        <section className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
            <h3 className="mb-4 flex items-center gap-2 font-black text-navy"><Wand2 className="text-royal" /> AI Output</h3>
            <div className="space-y-3">
              {["Predicted CGPA: 8.7", "Placement readiness: 82%", "ATS resume score: 76/100", "Recommended daily goal: 90 minutes"].map((x) => <div key={x} className="rounded-xl bg-slate-50 p-4 font-bold text-navy">{x}</div>)}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
            <h3 className="mb-4 font-black text-navy">Uploads & Actions</h3>
            <button className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-royal bg-purple-50 font-black text-royal"><Upload size={18} /> Upload PDF Resume / Assignment</button>
            <button className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-royal font-black text-white"><Bot size={18} /> Generate Recommendation</button>
          </div>
        </section>
      </div>
    </div>
  );
}

function Bubble({ who, text, right = false }) {
  return <div className={`mb-4 flex ${right ? "justify-end" : "justify-start"}`}><div className={`max-w-[78%] rounded-2xl px-4 py-3 ${right ? "bg-royal text-white" : "bg-white text-navy shadow-sm"}`}><p className="text-xs font-black uppercase opacity-70">{who}</p><p className="mt-1 font-semibold">{text}</p></div></div>;
}
