import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosClient from "../Service/axiosClient";
import logo1 from "../assets/logo1.png";
import logo2 from "../assets/logo2.png";
import { FiArrowLeft, FiEye, FiEyeOff } from "react-icons/fi";

const LoginPage = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false); 

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(""); 
    
    try {
      const res = await axiosClient.post("/login", {
        username,
        password,
      });

      const { access_token, user } = res.data;

      localStorage.setItem("token", access_token);
      localStorage.setItem("username", user.username);
      localStorage.setItem("nama", user.nama);
      localStorage.setItem("role", user.nama_peran);


      switch (user.nama_peran) {
  case "admin":
  case "super_admin": 
    navigate("/dashboard/AdminDashboard");
    break;
  case "admin_opd":
    navigate("/dashboard/AdminOpdDashboard");
    break;
  case "tim_verifikasi":
    navigate("/dashboard/TimVerifikasiDashboard");
    break;
  default:
    setError("Role tidak dikenali");
}

    } catch (err) {
      console.error("❌ Login error:", err.response?.data || err.message);
      if (err.response?.status === 401) {
        setError("Username atau password salah!");
      } else if (err.response?.status === 500) {
        setError("Server error, coba lagi nanti");
      } else {
        setError(err.response?.data?.message || "Gagal login, coba lagi");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center  p-4 font-space">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="dashedPattern" width="34" height="44" patternUnits="userSpaceOnUse">
              <path d="M 0 0 L 34 0" stroke="#80808055" strokeWidth="1" strokeDasharray="4 4" />
              <path d="M 0 0 L 0 44" stroke="#80808055" strokeWidth="1" strokeDasharray="4 4" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dashedPattern)" />
        </svg>
      </div>
      <div className="bg-white p-2 z-10  rounded-xl shadow-lg flex  flex-col md:flex-row w-full max-w-4xl overflow-hidden">
        {/* Left Side */}
        <div className="bg-[#A32C2B] rounded-md  text-white flex-1 p-8   flex flex-col justify-between">
          <div>
            <Link to="/" className="text-red-800 text-2xl bg-white p-1 rounded-md  inline-flex items-center ">
              <FiArrowLeft />
            </Link>
            <h1 className="lg:text-4xl text-3xl  mt-6 font-medium">
              Selamat datang, <br /> di aplikasiberakhlak
            </h1>
            <p className="mt-2 text-md">Pemerintah Provinsi Sumatra Barat</p>
          </div>
          <p className="text-sm lg:mt-60 md:mt-40 mt-20">
            Setiap aparatur sipil negara yang bertugas sebagai pegawai pusat maupun pegawai daerah harus mempunyai core values yang sama
          </p>
        </div>

        {/* Right Side */}
        <div className="flex-1 p-8 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-6">
            <img src={logo1} alt="logo" className="h-12" />
            <img src={logo2} alt="logo" className="h-10" />
          </div>

          <p className="text-gray-400 text-sm mb-10 ">Gunakan form dibawah ini untuk login ke aplikasi</p>

          {error && (
            <div className="mb-4 p-3 rounded-md bg-red-100 border border-red-400 text-red-700 text-sm">
              {error}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-red-700"
              disabled={loading} 
            />

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-red-700"
                disabled={loading} 
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-3 flex items-center text-gray-500"
                disabled={loading} 
              >
                {showPassword ? <FiEye /> : <FiEyeOff />}
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-[#A32C2B]  text-white py-2 rounded-md hover:bg-red-800 mt-4 transition mb-8 disabled:opacity-50"
              disabled={loading} // ADD: Disable saat loading
            >
              {loading ? "Masuk..." : "Masuk"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
