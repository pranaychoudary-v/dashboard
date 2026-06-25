import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/api",
  timeout: 15000
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("mru_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const login = async (role, email, password) => {
  const { data } = await api.post("/auth/login", { role, email, password });
  localStorage.setItem("mru_token", data.access_token);
  localStorage.setItem("mru_role", role);
  return data;
};
