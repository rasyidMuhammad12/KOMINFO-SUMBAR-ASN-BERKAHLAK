import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => {
    if (response.config.url.includes("/login") && response.status === 200) {
      const data = response.data;
      if (data.access_token && data.user) {
        localStorage.setItem("token", data.access_token);
        localStorage.setItem("id_user", data.user.id);
        localStorage.setItem("nama", data.user.nama);
        localStorage.setItem("role", data.user.nama_peran);
        localStorage.setItem("redirect", data.redirect);
      }
    }
    return response;
  },
  (error) => {
    console.error("❌ API Error:", error.response?.data || error.message);

    if (error.response && error.response.status === 401) {
      console.warn("⚠️ Token tidak valid atau expired, redirect ke login...");
      localStorage.clear();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
