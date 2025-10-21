import React, { useState } from "react";
import avatar from "../../../assets/logo1.png";
import logo from "../../../assets/logo2.png";
import UploadTab from "./UploadTab";
import VerifikasiTab from "./VerifikasiTab";
import StatistikTab from "./StatistikTab";
import UpdatePasswordModal from "../../../Components/UpdatePasswordModal"; // pastikan path benar

const AdminOpdDashboard = () => {
  const username = localStorage.getItem("nama") || "Admin OPD";
  const [activeTab, setActiveTab] = useState("upload");
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-space">
      {/* Topbar */}
      <header className="flex justify-between items-center px-6 py-3 bg-[#AD2426] ">
        {/* Logo */}
        <div className="flex items-center gap-2 bg-white py-2 px-4 rounded-lg">
          <img src={logo} alt="Logo" className="h-9" />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowPasswordModal(true)}
            className="bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/30 transition"
          >
            Update Password
          </button>

          <button
            onClick={() => {
              localStorage.clear();
              window.location.href = "/login";
            }}
            className="bg-white text-[#AD2426] px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-100 transition"
          >
            Logout
          </button>

          <div className="w-9 h-9 rounded-full bg-white p-2">
            <img src={avatar} alt="avatar" className="w-full h-full object-contain" />
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 p-6">
        <div className="px-8 py-3">
          <div className="leading-none">
            <p className="text-md font-semibold text-red-700">Selamat Datang</p>
            <p className="text-xl font-semibold text-red-700 mb-6">
              Admin {username}
            </p>
          </div>

          {/* Tabs */}
          <div className="flex gap-6 mb-6 flex-wrap">
            {["upload", "verifikasi", "statistik"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 font-medium transition ${
                  activeTab === tab
                    ? "bg-[#AD2426] text-white py-2 px-4 rounded-lg"
                    : "text-gray-600 hover:text-red-600"
                }`}
              >
                {tab === "upload" && "Upload"}
                {tab === "verifikasi" && "Hasil Verifikasi"}
                {tab === "statistik" && "Statistik Poin"}
              </button>
            ))}
          </div>

          {/* Content */}
          {activeTab === "upload" && <UploadTab />}
          {activeTab === "verifikasi" && <VerifikasiTab />}
          {activeTab === "statistik" && <StatistikTab />}
        </div>
      </main>

      {/* Modal Update Password */}
      {showPasswordModal && (
        <UpdatePasswordModal onClose={() => setShowPasswordModal(false)} />
      )}
    </div>
  );
};

export default AdminOpdDashboard;
