import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Lock, Mail, User } from "lucide-react";

const getUsers = () => JSON.parse(localStorage.getItem("mru_users") || "[]");
const saveUsers = (users) => localStorage.setItem("mru_users", JSON.stringify(users));

export default function Register() {
  const navigate = useNavigate();
  const [theme, setTheme] = useState(localStorage.getItem("mru_theme") || "dark");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [role, setRole] = useState("Student");
  const [showPass, setShowPass] = useState(false);

  useEffect(() => {
    localStorage.setItem("mru_theme", theme);
  }, [theme]);

  const showToast = (msg) => alert(msg);

  const handleCreate = (e) => {
    e.preventDefault();
    if (!name.trim()) return showToast("Enter full name");
    if (!email.trim()) return showToast("Enter email");
    if (!password) return showToast("Enter password");
    if (password !== confirm) return showToast("Passwords do not match");
    const users = getUsers();
    if (users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) return showToast("Email already registered");
    const newUser = { role, name: name.trim(), email: email.trim().toLowerCase(), password };
    saveUsers([...users, newUser]);
    showToast("Account created. Please login.");
    navigate("/login");
  };

  const bg = theme === "dark" ? "bg-slate-950 text-white" : "bg-white text-slate-900";

  return (
    <main className={`${bg} min-h-screen`}>
      <div className="max-w-md mx-auto p-6">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-semibold">Create Your Account</h2>
          <p className="text-sm text-slate-500">Join Malla Reddy University</p>
        </div>

        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-sm">Full Name</label>
            <div className="mt-2 flex items-center gap-3 rounded-lg bg-slate-100/10 p-3">
              <User size={18} />
              <input value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-transparent outline-none" placeholder="Enter your full name" />
            </div>
          </div>

          <div>
            <label className="block text-sm">Email</label>
            <div className="mt-2 flex items-center gap-3 rounded-lg bg-slate-100/10 p-3">
              <Mail size={18} />
              <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-transparent outline-none" placeholder="Enter your email" />
            </div>
          </div>

          <div>
            <label className="block text-sm">Password</label>
            <div className="mt-2 flex items-center gap-3 rounded-lg bg-slate-100/10 p-3">
              <Lock size={18} />
              <input type={showPass ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-transparent outline-none" placeholder="Create a password" />
              <button type="button" onClick={() => setShowPass((s) => !s)}>{showPass ? <EyeOff size={18} /> : <Eye size={18} />}</button>
            </div>
          </div>

          <div>
            <label className="block text-sm">Confirm Password</label>
            <div className="mt-2 flex items-center gap-3 rounded-lg bg-slate-100/10 p-3">
              <Lock size={18} />
              <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className="w-full bg-transparent outline-none" placeholder="Confirm your password" />
            </div>
          </div>

          <div>
            <label className="block text-sm">Register As</label>
            <div className="mt-2 flex gap-3">
              <button type="button" onClick={() => setRole("Student")} className={`px-4 py-2 rounded-xl ${role === "Student" ? "bg-gradient-to-r from-purple-500 to-blue-600 text-white" : "bg-slate-100/10"}`}>Student</button>
              <button type="button" onClick={() => setRole("Faculty")} className={`px-4 py-2 rounded-xl ${role === "Faculty" ? "bg-gradient-to-r from-purple-500 to-blue-600 text-white" : "bg-slate-100/10"}`}>Faculty</button>
            </div>
          </div>

          <button type="submit" className="w-full rounded-lg bg-gradient-to-r from-purple-500 to-blue-600 px-4 py-3 text-white">Create Account</button>
        </form>

        <div className="mt-4 text-center text-sm">
          Already have an account? <button onClick={() => navigate('/login')} className="text-indigo-400 font-semibold">Login</button>
        </div>
      </div>
    </main>
  );
}
