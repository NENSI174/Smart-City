import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const API_URL = `${BASE_URL}/api/issues`;

export const createIssue = (data: any) => {
  return axios.post(API_URL, data);
};