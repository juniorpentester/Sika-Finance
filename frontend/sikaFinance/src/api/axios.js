import axios from "axios";

// use appropriate instance depending on the environment (development or production)
const BASE_URL =
  import.meta.env.MODE === "development" ? "http://localhost:6001/api" : "/api";
const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true
});

export default api;
