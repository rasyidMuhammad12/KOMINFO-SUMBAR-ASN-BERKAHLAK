import React, { useState, useEffect } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import Sidebar from "./Sidebar";
import DashboardContent from "./Content/DashboardContent";
import BeritaContent from "./Content/BeritaContent";
import StatistikContent from "./Content/StatistikContent";
import DraftContent from "./Content/DraftContent";
import avatar from "../../../assets/logo1.png";

const AdminDashboard = () => {
  const username = localStorage.getItem("nama");

  const [activeMenu, setActiveMenu] = useState(
    localStorage.getItem("activeMenu") || "Dashboard"
  );
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [draftCount, setDraftCount] = useState(0);

  // ✅ Tambahkan editId
  const [editId, setEditId] = useState(null);

  const resetDraftCount = () => setDraftCount(0);

  useEffect(() => {
    localStorage.setItem("activeMenu", activeMenu);
  }, [activeMenu]);

  const renderContent = () => {
    switch (activeMenu) {
      case "Dashboard":
        return <DashboardContent username={username} />;
      case "Berita":
        return (
          <BeritaContent
            editId={editId}
            setEditId={setEditId}
            setActiveMenu={setActiveMenu}
          />
        );
      case "Statistik":
        return <StatistikContent />;
      case "Draft":
        return (
          <DraftContent
            setDraftCount={setDraftCount}
            setActiveMenu={setActiveMenu}
            setEditId={setEditId}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f0f0] flex font-space relative">
      <Sidebar
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        draftCount={draftCount}
        resetDraftCount={resetDraftCount}
      />

      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 md:hidden z-40"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      <main className="flex-1 p-3">
        <div className="flex justify-between items-center mb-3">
          <button
            className="md:hidden text-[#AD2426]"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            {isSidebarOpen ? <LuX size={24} /> : <LuMenu size={24} />}
          </button>

          <div className="flex items-center gap-4 ml-auto">
            <div className="rounded-full bg-white p-3">
              <img src={avatar} alt="avatar" className="h-5 w-5 " />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-3 lg:max-h-[680px] lg:min-h-[680px] sm:max-h-[500px] sm:min-h-[500px] overflow-y-auto custom-scrollbar">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
