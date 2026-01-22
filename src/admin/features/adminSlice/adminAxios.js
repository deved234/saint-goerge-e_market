import axios from "axios";

const adminAxios = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "X-Saint-George-Key": import.meta.env.VITE_API_KEY,
    Accept: "application/json",
  },
});

adminAxios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default adminAxios;



