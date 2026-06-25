import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ChevronsUpDown,
  Eye,
  EyeOff,
  Lock,
  Mail,
  SunMoon,
  User,
  TrendingUp,
  Bot,
  Target,
  GraduationCap,
  Mic2,
  Shield,
  Zap,
  Phone,
} from "lucide-react";

const roleOptions = ["Student", "Faculty"];

const sampleUsers = [
  { role: "Student", name: "MRU Student", email: "student@mru.edu", roll: "S1234567", password: "Password123" },
  { role: "Faculty", name: "MRU Faculty", email: "faculty@mru.edu", password: "Password123" },
];

const getUsers = () => JSON.parse(localStorage.getItem("mru_users") || "[]");
const saveUsers = (users) => localStorage.setItem("mru_users", JSON.stringify(users));

export default function Login() {
  const navigate = useNavigate();
  const [loginRole, setLoginRole] = useState("Student");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  const [toast, setToast] = useState({ open: false, message: "", type: "success" });
  const [theme, setTheme] = useState(localStorage.getItem("mru_theme") || "dark");
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("mru_users")) saveUsers(sampleUsers);
  }, []);

  useEffect(() => {
    localStorage.setItem("mru_theme", theme);
  }, [theme]);

  const showToast = (message, type = "success") => {
    setToast({ open: true, message, type });
    window.clearTimeout(window._mru_toast);
    window._mru_toast = window.setTimeout(() => setToast({ open: false, message: "", type: "success" }), 3000);
  };

  const validateLogin = () => {
    if (!loginEmail.trim()) return "Please enter email or roll";
    if (!loginPassword.trim()) return "Please enter password";
    return "";
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const v = validateLogin();
    if (v) return showToast(v, "error");
    const users = getUsers();
    const id = loginEmail.trim();
    const user = users.find((u) => u.role === loginRole && (u.email === id || u.roll === id));
    if (!user) return showToast("No account found", "error");
    if (user.password !== loginPassword) return showToast("Incorrect password", "error");
    localStorage.setItem("mru_token", "mru-demo-token");
    localStorage.setItem("mru_role", loginRole.toLowerCase());
    localStorage.setItem("mru_current_user", JSON.stringify(user));
    showToast("Signed in", "success");
    setTimeout(() => navigate("/dashboard"), 700);
  };

  return (
    <main className={`relative min-h-screen overflow-hidden ${theme === "dark" ? "bg-slate-950" : "bg-white"}`}>
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            theme === "dark"
              ? "linear-gradient(rgba(15, 23, 42, 0.55), rgba(15, 23, 42, 0.55)), url('/login-bg-full.jpg')"
              : "linear-gradient(rgba(255, 255, 255, 0.55), rgba(255, 255, 255, 0.55)), url('/login-bg-full.jpg')",
          backgroundColor: theme === "dark" ? "#020617" : "#f8fafc",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Gradient Overlay */}
      <div className={`absolute inset-0 ${theme === "dark" ? "bg-gradient-to-b from-blue-950/60 via-purple-950/70 to-slate-950/80" : "bg-white/40"}`} />
      
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-purple-400 rounded-full opacity-20"
            animate={{ y: [0, -100, 0], x: [0, Math.random() * 100 - 50, 0] }}
            transition={{ duration: 8 + i * 2, repeat: Infinity }}
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl p-6 md:p-8 h-screen flex flex-col">
        {/* Header */}
        <header className={`flex items-center justify-between mb-8 ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-red-500 to-yellow-500 flex items-center justify-center text-white font-bold text-xl shadow-lg">
              MR
            </div>
            <div>
              <div className="font-bold text-xl tracking-wider">MALLA REDDY UNIVERSITY</div>
              <div className="text-sm text-slate-300">Beyond Education. Inspiring Innovation.</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2 backdrop-blur-xl ${theme === "dark" ? "bg-white/10 text-white" : "bg-slate-900/20 text-slate-900"} hover:bg-white/20 transition`}
            >
              <SunMoon size={18} />
              <span className="text-sm font-medium">{theme === "dark" ? "Dark" : "Light"}</span>
            </button>

            {/* Role Selector Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowRoleMenu((s) => !s)}
                className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2 backdrop-blur-xl font-medium transition ${theme === "dark" ? "bg-purple-600/30 text-white border border-purple-400/50 hover:bg-purple-600/50" : "bg-slate-900/20 text-slate-900 border border-slate-400/30"}`}
              >
                <User size={18} />
                <span>{loginRole} Login</span>
                <ChevronsUpDown size={16} />
              </button>

              {showRoleMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`absolute right-0 mt-3 w-56 rounded-2xl backdrop-blur-xl shadow-2xl border ${theme === "dark" ? "bg-slate-900/90 border-purple-400/30" : "bg-white/90 border-slate-200"} p-2 z-50`}
                >
                  {roleOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setLoginRole(opt);
                        setShowRoleMenu(false);
                      }}
                      className={`w-full text-left rounded-lg px-4 py-3 font-medium transition ${
                        loginRole === opt
                          ? "bg-gradient-to-r from-purple-500 to-blue-600 text-white"
                          : `${theme === "dark" ? "text-slate-200 hover:bg-white/10" : "text-slate-700 hover:bg-slate-100"}`
                      }`}
                    >
                      {opt} Login
                    </button>
                  ))}
                </motion.div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content Grid */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 items-start">
          {/* Left: Login Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className={`backdrop-blur-3xl border rounded-3xl p-8 shadow-2xl ${
              theme === "dark"
                ? "bg-slate-900/40 border-purple-400/30"
                : "bg-white/70 border-slate-200/50"
            }`}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-purple-400 to-blue-500 flex items-center justify-center text-white">
                <GraduationCap size={24} />
              </div>
              <h2 className={`text-3xl font-bold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Welcome Back 👋</h2>
            </div>
            <p className={`text-sm mb-8 ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>
              Sign in to your AI-powered academic dashboard
            </p>

            <form onSubmit={handleLogin} className="space-y-6">
              {/* Roll/Email Input */}
              <div>
                <label className={`text-sm font-medium mb-2 block ${theme === "dark" ? "text-slate-300" : "text-slate-700"}`}>
                  Roll Number or Email
                </label>
                <div
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 backdrop-blur-lg transition ${
                    theme === "dark"
                      ? "bg-slate-800/50 border border-purple-400/20 focus-within:border-purple-400/50"
                      : "bg-white/50 border border-slate-300/30 focus-within:border-slate-400"
                  }`}
                >
                  <Mail size={18} className={theme === "dark" ? "text-purple-400" : "text-slate-600"} />
                  <input
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="Enter your roll number or email"
                    className={`w-full bg-transparent outline-none text-sm font-medium placeholder-opacity-60 ${
                      theme === "dark" ? "text-white placeholder-slate-400" : "text-slate-900 placeholder-slate-500"
                    }`}
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label className={`text-sm font-medium mb-2 block ${theme === "dark" ? "text-slate-300" : "text-slate-700"}`}>
                  Password
                </label>
                <div
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 backdrop-blur-lg transition ${
                    theme === "dark"
                      ? "bg-slate-800/50 border border-purple-400/20 focus-within:border-purple-400/50"
                      : "bg-white/50 border border-slate-300/30 focus-within:border-slate-400"
                  }`}
                >
                  <Lock size={18} className={theme === "dark" ? "text-purple-400" : "text-slate-600"} />
                  <input
                    type={showLoginPassword ? "text" : "password"}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter your password"
                    className={`flex-1 bg-transparent outline-none text-sm font-medium placeholder-opacity-60 ${
                      theme === "dark" ? "text-white placeholder-slate-400" : "text-slate-900 placeholder-slate-500"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword((s) => !s)}
                    className={`transition ${theme === "dark" ? "text-slate-300 hover:text-white" : "text-slate-600 hover:text-slate-900"}`}
                  >
                    {showLoginPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Remember & Forgot */}
              <div className="flex items-center justify-between text-sm">
                <label className={`flex items-center gap-2 cursor-pointer ${theme === "dark" ? "text-slate-300" : "text-slate-700"}`}>
                  <input type="checkbox" className="h-4 w-4 rounded" />
                  Remember me
                </label>
                <button type="button" className={`font-medium transition ${theme === "dark" ? "text-purple-400 hover:text-purple-300" : "text-purple-600 hover:text-purple-700"}`}>
                  Forgot Password?
                </button>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="w-full rounded-2xl bg-gradient-to-r from-purple-500 to-blue-600 px-6 py-3 text-white font-bold flex items-center justify-center gap-2 shadow-lg hover:shadow-purple-500/50 transition transform hover:scale-105"
              >
                Login <ArrowRight size={18} />
              </button>

              {/* Divider */}
              <div className="flex items-center gap-3">
                <div className={`flex-1 h-px ${theme === "dark" ? "bg-slate-600" : "bg-slate-300"}`} />
                <span className={`text-sm ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>OR</span>
                <div className={`flex-1 h-px ${theme === "dark" ? "bg-slate-600" : "bg-slate-300"}`} />
              </div>

              {/* Register Link */}
              <p className={`text-center text-sm ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => navigate("/register")}
                  className={`font-bold transition ${theme === "dark" ? "text-purple-400 hover:text-purple-300" : "text-purple-600 hover:text-purple-700"}`}
                >
                  Register
                </button>
              </p>
            </form>
          </motion.div>

          {/* Right: Feature Cards Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            {/* Feature Card 1 */}
            <motion.div whileHover={{ y: -5 }} className={`backdrop-blur-2xl border rounded-2xl p-5 shadow-lg ${theme === "dark" ? "bg-gradient-to-br from-teal-500/20 to-emerald-500/20 border-teal-400/30" : "bg-gradient-to-br from-teal-100/50 to-emerald-100/50 border-teal-300/50"}`}>
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-green-400 to-teal-500 flex items-center justify-center text-white flex-shrink-0">
                  <TrendingUp size={24} />
                </div>
                <div>
                  <div className={`font-bold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Attendance Tracking</div>
                  <p className={`text-sm ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>Track and analyze your attendance in real-time.</p>
                </div>
              </div>
            </motion.div>

            {/* Feature Card 2 */}
            <motion.div whileHover={{ y: -5 }} className={`backdrop-blur-2xl border rounded-2xl p-5 shadow-lg ${theme === "dark" ? "bg-gradient-to-br from-purple-500/20 to-violet-500/20 border-purple-400/30" : "bg-gradient-to-br from-purple-100/50 to-violet-100/50 border-purple-300/50"}`}>
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center text-white flex-shrink-0">
                  <Bot size={24} />
                </div>
                <div>
                  <div className={`font-bold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>AI Academic Assistant</div>
                  <p className={`text-sm ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>Get instant answers to your academic queries.</p>
                </div>
              </div>
            </motion.div>

            {/* Feature Card 3 */}
            <motion.div whileHover={{ y: -5 }} className={`backdrop-blur-2xl border rounded-2xl p-5 shadow-lg ${theme === "dark" ? "bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border-yellow-400/30" : "bg-gradient-to-br from-yellow-100/50 to-orange-100/50 border-yellow-300/50"}`}>
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white flex-shrink-0">
                  <Target size={24} />
                </div>
                <div>
                  <div className={`font-bold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Performance Prediction</div>
                  <p className={`text-sm ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>AI-powered insights to boost your academic performance.</p>
                </div>
              </div>
            </motion.div>

            {/* Feature Card 4 */}
            <motion.div whileHover={{ y: -5 }} className={`backdrop-blur-2xl border rounded-2xl p-5 shadow-lg ${theme === "dark" ? "bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-blue-400/30" : "bg-gradient-to-br from-blue-100/50 to-cyan-100/50 border-blue-300/50"}`}>
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center text-white flex-shrink-0">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <div className={`font-bold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>Placement Dashboard</div>
                  <p className={`text-sm ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>Track placement opportunities and career progress.</p>
                </div>
              </div>
            </motion.div>

            {/* Feature Card 5 */}
            <motion.div whileHover={{ y: -5 }} className={`backdrop-blur-2xl border rounded-2xl p-5 shadow-lg ${theme === "dark" ? "bg-gradient-to-br from-pink-500/20 to-rose-500/20 border-pink-400/30" : "bg-gradient-to-br from-pink-100/50 to-rose-100/50 border-pink-300/50"}`}>
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center text-white flex-shrink-0">
                  <Mic2 size={24} />
                </div>
                <div>
                  <div className={`font-bold ${theme === "dark" ? "text-white" : "text-slate-900"}`}>AI Voice Assistant</div>
                  <p className={`text-sm ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>Voice-enabled support for seamless interaction.</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className={`grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t ${theme === "dark" ? "border-slate-700" : "border-slate-300"}`}
        >
          <div className="flex items-center gap-2">
            <Shield size={20} className={theme === "dark" ? "text-purple-400" : "text-purple-600"} />
            <div>
              <div className={`text-xs font-bold ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>Secure & Safe</div>
              <p className={`text-xs ${theme === "dark" ? "text-slate-500" : "text-slate-500"}`}>Top-notch security</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Zap size={20} className={theme === "dark" ? "text-purple-400" : "text-purple-600"} />
            <div>
              <div className={`text-xs font-bold ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>AI Powered</div>
              <p className={`text-xs ${theme === "dark" ? "text-slate-500" : "text-slate-500"}`}>Advanced algorithms</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Phone size={20} className={theme === "dark" ? "text-purple-400" : "text-purple-600"} />
            <div>
              <div className={`text-xs font-bold ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>24/7 Support</div>
              <p className={`text-xs ${theme === "dark" ? "text-slate-500" : "text-slate-500"}`}>Always here to help</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp size={20} className={theme === "dark" ? "text-purple-400" : "text-purple-600"} />
            <div>
              <div className={`text-xs font-bold ${theme === "dark" ? "text-slate-300" : "text-slate-600"}`}>Smart Analytics</div>
              <p className={`text-xs ${theme === "dark" ? "text-slate-500" : "text-slate-500"}`}>Real-time insights</p>
            </div>
          </div>
        </motion.div>

        {/* Copyright */}
        <div className={`text-center mt-6 text-xs ${theme === "dark" ? "text-slate-500" : "text-slate-600"}`}>
          © 2024 Malla Reddy University. All Rights Reserved.
        </div>
      </div>

      {/* Toast Notifications */}
      {toast.open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className={`fixed left-1/2 top-6 -translate-x-1/2 rounded-xl px-6 py-3 font-medium shadow-lg z-50 ${
            toast.type === "success"
              ? "bg-gradient-to-r from-green-400 to-emerald-500 text-white"
              : "bg-gradient-to-r from-red-400 to-rose-500 text-white"
          }`}
        >
          {toast.message}
        </motion.div>
      )}
    </main>
  );
}
