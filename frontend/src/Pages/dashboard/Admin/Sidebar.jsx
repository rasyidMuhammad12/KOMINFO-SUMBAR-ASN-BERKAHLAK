import { useState } from "react";
import {
  LuCompass,
  LuNewspaper,
  LuFolderOpen,
  LuChartSpline,
  LuDoorOpen,
  LuUserRoundCog,
} from "react-icons/lu";
import logo from "../../../assets/logo2.png";
import UpdatePasswordModal from "../../../Components/UpdatePasswordModal";

const Sidebar = ({
  activeMenu,
  setActiveMenu,
  isSidebarOpen,
  setIsSidebarOpen,
  draftCount,
  resetDraftCount,
}) => {
  const [role] = useState(localStorage.getItem("role"));
  const [showModal, setShowModal] = useState(false);

  const menus = [
    { name: "Dashboard", icon: <LuCompass size={22} /> },
    ...(role !== "super_admin" ? [{ name: "Berita", icon: <LuNewspaper size={22} /> }] : []),
    { name: "Statistik", icon: <LuChartSpline size={22} /> },
    { name: "Draft", icon: <LuFolderOpen size={22} /> },
   
  ];

  return (
    <>
      {/* SIDEBAR */}
      <aside
        className={`fixed md:static  rounded-r-2xl top-0 left-0 h-full w-60 bg-[#f0f0f0] py-4 pl-10 pr-5 flex flex-col transform transition-transform duration-300 z-50
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        <img src={logo} alt="BerAKHLAK" className="h-auto w-30 mb-10" />

        <ul className="space-y-5 mt-5 flex-1">
          {menus.map((item) => (
            <li
              key={item.name}
              className={`flex items-center justify-between font-medium cursor-pointer hover:bg-gray-200 p-2 rounded-lg hover:translate-x-2 transition duration-200 ${
                activeMenu === item.name
                  ? "text-white bg-red-800 p-2 rounded-lg hover:bg-red-700"
                  : "text-red-700"
              }`}
              onClick={() => {
                setActiveMenu(item.name);
                setIsSidebarOpen(false);
                if (item.name === "Draft") resetDraftCount();
              }}
            >
              <div className="flex items-center gap-3">
                {item.icon}
                {item.name}
              </div>

              {item.name === "Draft" && draftCount > 0 && (
                <span className="bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {draftCount}
                </span>
              )}
            </li>
          ))}
        </ul>
          <div className="mt-80">
             <button
          className="text-[#AD2426] mb-5 text-left font-semibold flex items-center gap-3 cursor-pointer"
          onClick={() => setShowModal(true)}
        >
          <LuUserRoundCog size={20} />
          Settings
        </button>

        <button
          className="text-[#AD2426] text-left font-semibold mb-10 flex items-center gap-3 cursor-pointer"
          onClick={() => {
            localStorage.clear();
            window.location.href = "/login";
          }}
        >
          <LuDoorOpen size={20} />
          Logout
        </button>
          </div>
       
      </aside>

      {/* MODAL */}
      {showModal && <UpdatePasswordModal onClose={() => setShowModal(false)} />}
    </>
  );
};

export default Sidebar;
