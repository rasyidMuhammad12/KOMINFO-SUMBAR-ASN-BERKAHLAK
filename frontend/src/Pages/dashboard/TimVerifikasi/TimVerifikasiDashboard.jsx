import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FiSearch, FiMenu, FiX, FiBell } from "react-icons/fi";
import logo1 from "../../../assets/logo1.png";
import logo2 from "../../../assets/logo2.png";
import axiosClient from "../../../Service/axiosClient";
import UpdatePasswordModal from "../../../Components/UpdatePasswordModal";

const TimVerifikasiDashboard = () => {
  const [opdList, setOpdList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // 🟡 Notifikasi state
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0); // ✅ badge counter
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const seenDetailsRef = useRef(new Set());

  // Fetch daftar OPD
  useEffect(() => {
    const fetchOPD = async () => {
      try {
        const res = await axiosClient.get("/user");
        const filtered = res.data.filter((user) => user.id_peran === "PRN-004");
        setOpdList(filtered);
      } catch (err) {
        console.error("❌ Gagal fetch User:", err);
      }
    };
    fetchOPD();
  }, []);

  // 🟡 Polling notifikasi
  // 🟡 Polling notifikasi
useEffect(() => {
  const fetchNotifications = async () => {
    try {
      const res = await axiosClient.get("/form-opd/all-data");
      if (res.data && res.data.data) {
        const newNotifs = [];

        res.data.data.forEach((form) => {
          form.details.forEach((detail) => {
            // Gunakan ID detail sebagai unique ID untuk notifikasi
            const uniqueDetailId = `${form.id_user}-${detail.id_detail}`;

            if (
              (detail.status === "ST-001" || detail.status === "ST-002") &&
              !seenDetailsRef.current.has(uniqueDetailId)
            ) {
              newNotifs.push({
                id: uniqueDetailId,
                nama_opd: form.nama,
                message: `${form.nama} telah mengirimkan bukti kegiatan baru.`,
                waktu: new Date().toLocaleString(),
              });

              // ✅ Tandai detail ini sudah "terlihat"
              seenDetailsRef.current.add(uniqueDetailId);
            }
          });
        });

        if (newNotifs.length > 0) {
          setNotifications((prev) => [...newNotifs, ...prev]);
          setUnreadCount((prev) => prev + newNotifs.length);
        }
      }
    } catch (error) {
      console.error("❌ Gagal fetch notifikasi:", error);
    }
  };

  fetchNotifications();
  const interval = setInterval(fetchNotifications, 10000);
  return () => clearInterval(interval);
}, []);

  // 🟡 Klik tombol notifikasi → hanya hilangkan badge, notifikasi tetap ada
  const handleNotifClick = () => {
    setShowNotifDropdown(!showNotifDropdown);
    setUnreadCount(0);
  };

  const filteredList = opdList.filter((opd) =>
    (opd.nama || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 font-space">
      {/* 🔸 HEADER RESPONSIF */}
      <header className="bg-[#AD2426] rounded-b-2xl py-8 relative">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Kiri: Logo + Judul */}
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-lg hidden sm:block">
              <img src={logo2} alt="Logo" className="h-10 w-auto" />
            </div>
            <div>
              <h1 className="text-lg md:text-2xl font-bold text-white">
                Dashboard Tim Verifikasi
              </h1>
              <p className="text-xs md:text-sm text-white opacity-90">
                Pantau dan verifikasi bukti kegiatan OPD dengan mudah
              </p>
            </div>
          </div>

          {/* Kanan: Tombol Aksi (Desktop) */}
          <div className="hidden sm:flex items-center gap-3 relative">
            {/* 🛎 Notifikasi */}
            <div className="relative">
              <button
                onClick={handleNotifClick}
                className="text-white relative focus:outline-none"
              >
                <FiBell size={22} />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full px-1.5 transition-all">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Dropdown notifikasi */}
              {showNotifDropdown && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-lg max-h-96 overflow-y-auto z-50">
                  {notifications.length > 0 ? (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className="p-3 border-b border-gray-200 text-sm hover:bg-gray-50"
                      >
                        <p className="font-semibold text-gray-800">
                          {notif.nama_opd}
                        </p>
                        <p className="text-gray-600 text-xs">{notif.message}</p>
                        
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500 text-sm p-3 text-center">
                      Tidak ada notifikasi
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Tombol lainnya */}
            <button
              onClick={() => setShowPasswordModal(true)}
              className="bg-white text-[#AD2426] px-4 py-2 rounded-lg text-sm font-medium shadow-sm hover:bg-gray-100 transition"
            >
              Update Password
            </button>
            <button
              onClick={() => {
                localStorage.clear();
                window.location.href = "/login";
              }}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition"
            >
              Logout
            </button>
          </div>

          {/* Kanan: Hamburger Menu (Mobile) */}
          <div className="sm:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-white focus:outline-none"
            >
              {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Dropdown menu mobile */}
        {menuOpen && (
          <div className="sm:hidden absolute right-4 top-full mt-2 bg-white rounded-lg shadow-lg w-48 overflow-hidden z-50">
            <button
              onClick={() => {
                setShowPasswordModal(true);
                setMenuOpen(false);
              }}
              className="w-full text-left px-4 py-2 text-[#AD2426] hover:bg-gray-100 text-sm"
            >
              Update Password
            </button>
            <button
              onClick={() => {
                localStorage.clear();
                window.location.href = "/login";
              }}
              className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 text-sm"
            >
              Logout
            </button>
          </div>
        )}
      </header>

      {/* 🔸 Search bar */}
      <div className="mb-6 flex items-center lg:w-full max-w-md bg-gray-200 mx-4 md:ml-8 rounded-lg px-3 py-3 mt-6">
        <FiSearch className="text-gray-400 mr-2" size={18} />
        <input
          type="text"
          placeholder="Cari nama OPD..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 outline-none text-sm text-gray-700 bg-transparent"
        />
      </div>

      {/* 🔸 Daftar OPD */}
      <div className="space-y-4 mx-4 md:mx-8 bg-white p-2 rounded-xl min-h-[100px] max-h-[680px] lg:max-h-[530px] overflow-y-auto">
        {filteredList.length > 0 ? (
          filteredList.map((opd) => (
            <div
              key={opd.id}
              className="bg-white border-b rounded-t-lg border-gray-100 p-5 flex flex-col md:flex-row md:items-center md:justify-between hover:bg-gray-100 transition"
            >
              <div className="flex items-start gap-4 flex-1">
                <div className="bg-gray-100 text-orange-600 p-3 rounded-lg flex-shrink-0">
                  <img src={logo1} alt="Icon" className="h-5" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-gray-800">
                    {opd.nama}
                  </h2>
                  <p className="text-sm text-gray-500">
                    Monitoring bukti verifikasi OPD bulan ini.
                  </p>
                </div>
              </div>

              <div className="mt-4 md:mt-0 flex items-center gap-3">
                <Link to={`/dashboard/detail/${opd.id}`}>
                  <button className="bg-[#AD2426] text-white px-4 py-2 rounded-md text-sm">
                    Lihat Detail
                  </button>
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-sm">OPD tidak ditemukan.</p>
        )}
      </div>

      {/* Modal Update Password */}
      {showPasswordModal && (
        <UpdatePasswordModal onClose={() => setShowPasswordModal(false)} />
      )}
    </div>
  );
};

export default TimVerifikasiDashboard;
