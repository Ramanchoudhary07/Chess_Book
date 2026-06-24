import axios from "axios";

const api_url = import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1";

const api = axios.create({
  baseURL: api_url,
  withCredentials: true,
  headers: "'Content-Type': 'application/json'",
});

export default api;
