import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    Accept: "application/json",
    "X-Saint-George-Key": import.meta.env.VITE_API_KEY,
  },
});

export default api;
