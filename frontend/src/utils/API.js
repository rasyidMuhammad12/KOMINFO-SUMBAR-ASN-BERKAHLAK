// utils/API.js
import axios from "axios";
import AuthService from "../Service/AuthService";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

// Middleware: sisipkan token di header
API.interceptors.request.use((config) => {
  const token = AuthService.getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
