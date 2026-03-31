import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Automatically attach the JWT token to every request
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export const fetchIssues = () => API.get("/issues");
export const createIssue = (formData: FormData) => API.post("/issues", formData);
export const updateStatus = (id: number, status: string) => API.put(`/issues/${id}/status`, { status });
export const voteIssue = (id: number) => API.put(`/issues/${id}/vote`);
export const fetchStats = () => API.get("/issues/stats"); // You'll need to add this route to backend

export default API;