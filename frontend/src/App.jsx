import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import AppShell from "./components/AppShell.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import DetailPage from "./pages/DetailPage.jsx";
import AiPage from "./pages/AiPage.jsx";
import AdminPanel from "./pages/AdminPanel.jsx";
import { pages } from "./data/pages.js";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={<AppShell />}>
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        {pages.map((page) => {
          const Component = page.type === "ai" ? AiPage : DetailPage;
          return <Route key={page.path} path={page.path.replace(/^\//, "")} element={<Component page={page} />} />;
        })}
        <Route path="admin" element={<AdminPanel />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
