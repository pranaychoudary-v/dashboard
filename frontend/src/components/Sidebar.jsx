import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Bot, X } from "lucide-react";
import { motion } from "framer-motion";
import { menuSections } from "../data/pages.js";

export default function Sidebar({ open, onClose }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("mru_token");
    localStorage.removeItem("mru_current_user");
    localStorage.removeItem("mru_role");
    onClose?.();
    navigate("/login");
  };

  const content = (
    <aside className="flex h-full flex-col overflow-y-auto rounded-r-[18px] bg-gradient-to-b from-[#17115b] via-[#11124d] to-[#17106b] px-5 py-6 text-white shadow-2xl">
      <div className="mb-7 flex items-center justify-between lg:hidden">
        <p className="font-black">MRU Dashboard</p>
        <button onClick={onClose} className="rounded-lg bg-white/10 p-2" aria-label="Close menu">
          <X size={20} />
        </button>
      </div>
      <div className="hidden h-24 lg:block" />
      {menuSections.map((section) => (
        <div key={section.label} className="mb-6">
          <p className="mb-3 px-2 text-xs font-black uppercase tracking-wide text-white/90">{section.label}</p>
          <nav className="space-y-1">
            {section.items.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-4 rounded-xl px-4 py-3 text-[15px] font-bold transition ${
                      isActive ? "bg-royal text-white shadow-lg shadow-purple-950/30" : "text-white/95 hover:bg-white/10"
                    }`
                  }
                >
                  <Icon size={20} />
                  <span>{item.title}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>
      ))}
      <div className="mt-auto flex flex-col gap-4">
        <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-[#7b4cff] to-[#5130d8] p-5 shadow-xl">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-lg font-black">Hi, I'm EduBot</p>
              <p className="mt-2 text-sm font-semibold text-white/90">How can I help you today?</p>
            </div>
            <div className="grid h-16 w-16 place-items-center rounded-full bg-white/20">
              <Bot size={36} />
            </div>
          </div>
          <NavLink to="/ai-chatbot" onClick={onClose} className="mt-5 block rounded-lg bg-white px-5 py-3 text-center text-sm font-black text-royal">
            Chat Now
          </NavLink>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="rounded-2xl bg-white/10 px-5 py-3 text-sm font-black uppercase tracking-[0.18em] text-white transition hover:bg-white/20"
        >
          Logout
        </button>
      </div>
    </aside>
  );

  return (
    <>
      <div className="fixed left-0 top-0 z-50 hidden h-screen w-[320px] lg:block">{content}</div>
      {open && (
        <motion.div
          className="fixed left-0 top-0 z-50 h-screen w-[300px] lg:hidden"
          initial={{ x: -320 }}
          animate={{ x: 0 }}
          exit={{ x: -320 }}
        >
          {content}
        </motion.div>
      )}
    </>
  );
}
