import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true, // agar cookies use kar rahe ho (JWT ke liye)
});

export default api;
