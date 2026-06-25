import React, { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Bell, CalendarDays, ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Sidebar from "./Sidebar.jsx";
import { student } from "../data/pages.js";

export default function AppShell() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const [token, setToken] = useState(localStorage.getItem("mru_token"));

  useEffect(() => {
    setToken(localStorage.getItem("mru_token"));
  }, [location]);

  return (
    <div className="min-h-screen bg-[#f4f5ff] text-ink">
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      <Sidebar open={open} onClose={() => setOpen(false)} />

      <main className="lg:pl-[320px]">
        <section className="relative overflow-hidden rounded-b-[18px] bg-sky-100 shadow-soft">
          <div className="absolute inset-0 banner-sky" />
          <div className="absolute bottom-0 left-0 right-0 h-32 campus-strip" />
          <div className="relative z-10 flex h-[138px] items-start justify-between gap-4 px-4 py-4 sm:h-[168px] sm:px-8 lg:h-[258px] lg:px-10">
            <button
              className="rounded-xl bg-white/90 p-3 shadow-soft lg:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
            <div className="hidden items-center gap-3 lg:flex">
              <div className="grid h-16 w-16 place-items-center rounded-full bg-white text-3xl shadow-soft">🎓</div>
              <div>
                <div className="text-3xl font-black tracking-normal text-[#b31818]">MALLA REDDY</div>
                <div className="text-2xl font-black tracking-[0.28em] text-navy">UNIVERSITY</div>
              </div>
            </div>
            <div className="mx-auto text-center">
              <h1 className="text-2xl font-black tracking-normal text-navy sm:text-4xl lg:text-5xl">
                MALLA REDDY UNIVERSITY
              </h1>
              <p className="mt-2 hidden text-lg font-semibold text-navy sm:block">Beyond Education. Inspiring Innovation.</p>
            </div>
            <div className="flex min-w-fit items-center gap-2 sm:gap-5 sm:px-6">
              {token ? (
                <div className="flex items-center gap-2 rounded-full bg-white/80 px-3 py-2 shadow-soft backdrop-blur">
                  <div className="relative">
                    <Bell size={22} />
                    <span className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-red-500 text-xs font-bold text-white">3</span>
                  </div>
                  <CalendarDays className="hidden sm:block" size={22} />
                  <img src={student.avatar} alt="Profile" className="hidden h-14 w-14 rounded-full object-cover sm:block" />
                  <div className="hidden sm:block">
                    <p className="font-bold">{student.name}</p>
                    <p className="text-xs font-semibold text-slate-600">{student.year}</p>
                  </div>
                  <ChevronDown size={18} />
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigate('/login')}
                    className="rounded-xl bg-white/90 px-4 py-2 font-semibold shadow-soft hover:bg-white"
                  >
                    Login
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        <motion.section
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className="-mt-10 px-4 pb-8 sm:px-8 lg:-mt-16 lg:px-9"
        >
          <Outlet />
        </motion.section>
      </main>
    </div>
  );
}
