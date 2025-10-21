// src/components/PreviewModal.jsx
import React, { useEffect, useState } from "react";
import axiosClient from "../Service/axiosClient";
import "../assets/Modal.css";

const PreviewModal = ({ imageUrl, buktiId, onClose, onStatusUpdate }) => {
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showKeterangan, setShowKeterangan] = useState(false);
  const [keterangan, setKeterangan] = useState("");
  const [role, setRole] = useState("");
  const [notification, setNotification] = useState(null);
  const [statusBukti, setStatusBukti] = useState(null); // ✅ status dari API
  const [keteranganBukti, setKeteranganBukti] = useState(null); // ✅ keterangan penolakan

  // ✅ Ambil role user dari localStorage
  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    if (storedRole) {
      setRole(storedRole.toLowerCase());
    }
  }, []);

  // ✅ Saat imageUrl berubah → tampilkan modal + fetch data status bukti
  useEffect(() => {
    if (imageUrl && buktiId) {
      setShow(true);
      fetchStatusBukti(buktiId);
    }
  }, [imageUrl, buktiId]);

  // ✅ Fungsi ambil status bukti dari API
  const fetchStatusBukti = async (id) => {
    try {
      const res = await axiosClient.get("/form-opd/all-data");
      const allData = res.data.data;

      let foundDetail = null;

      // cari detail bukti berdasarkan ID
      for (const item of allData) {
        const detail = item.details.find((d) => d.id === id);
        if (detail) {
          foundDetail = detail;
          break;
        }
      }

      if (foundDetail) {
        setStatusBukti(foundDetail.status);
        setKeteranganBukti(foundDetail.keterangan);
      } else {
        setStatusBukti(null);
        setKeteranganBukti(null);
      }
    } catch (err) {
      console.error("❌ Gagal fetch status bukti:", err);
    }
  };

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleClose = () => {
    setShow(false);
    setTimeout(() => {
      onClose();
      setShowKeterangan(false);
      setKeterangan("");
      setStatusBukti(null);
      setKeteranganBukti(null);
    }, 300);
  };

  const handleUpdateStatus = async (status) => {
    try {
      setLoading(true);

      await axiosClient.post(`/form-opd/${buktiId}/update-status`, {
        status,
        keterangan: status === "ST-003" ? keterangan : null,
        _method: "put",
      });

      if (onStatusUpdate) onStatusUpdate(status);
      showNotification("✅ Status berhasil diperbarui!", "success");
      handleClose();
    } catch (err) {
      console.error("❌ Gagal update status:", err);
      showNotification("❌ Gagal update status", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleTolakClick = () => {
    if (!showKeterangan) {
      setShowKeterangan(true);
      return;
    }
    if (keterangan.trim() === "") {
      showNotification("⚠️ Mohon isi keterangan penolakan.", "warning");
      return;
    }
    handleUpdateStatus("ST-003");
  };

  // ✅ fungsi untuk translate status code ke label dan warna
  const renderStatusBadge = (status) => {
    if (!status) return null;
    let label = "";
    let color = "";

    switch (status) {
      case "ST-001":
        label = "Diterima";
        color = "bg-green-100 text-green-700 border-green-400";
        break;
      case "ST-002":
        label = "Diproses";
        color = "bg-blue-100 text-blue-700 border-blue-400";
        break;
      case "ST-003":
        label = "Ditolak";
        color = "bg-red-100 text-red-700 border-red-400";
        break;
      default:
        label = status;
        color = "bg-gray-100 text-gray-700 border-gray-400";
    }

    return (
      <span
        className={`inline-block px-3 py-1 rounded-full text-sm font-medium border ${color}`}
      >
        {label}
      </span>
    );
  };

  if (!imageUrl && !show) return null;

  return (
    <>
      {/* ✅ Notifikasi pojok kanan atas */}
      {notification && (
        <div
          className={`fixed top-5 right-5 px-4 py-3 rounded-lg shadow-lg text-sm font-medium z-[1000] transition-opacity duration-300 ${
            notification.type === "success"
              ? "bg-green-500 text-white"
              : notification.type === "error"
              ? "bg-red-500 text-white"
              : "bg-yellow-400 text-gray-800"
          }`}
        >
          {notification.message}
        </div>
      )}

      <div
        className={`fixed inset-0 flex items-center justify-center z-50 
        bg-black/50 backdrop-blur-sm transition-opacity duration-300
        ${show ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      >
        <div
          className={`bg-white mx-3 rounded-2xl shadow-2xl p-6 max-w-3xl w-full 
          transform transition-all duration-300
          ${show ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-800">
              Preview Bukti Upload
            </h2>
            <button
              onClick={handleClose}
              className="text-gray-500 hover:text-red-600 transition"
            >
              ✕
            </button>
          </div>

          {/* Image */}
          <div className="flex justify-center">
            <img
              src={imageUrl}
              alt="Preview Bukti"
              className="w-full max-h-[70vh] object-contain rounded-lg border border-gray-200"
            />
          </div>

          {/* ✅ Status & Keterangan */}
          {(statusBukti || keteranganBukti) && (
            <div className="mt-4">
              {statusBukti && (
                <div className="mb-2">
                  <span className="text-sm font-medium text-gray-700 mr-2">
                    Status:
                  </span>
                  {renderStatusBadge(statusBukti)}
                </div>
              )}
              {statusBukti === "ST-003" && keteranganBukti && (
                <div className="text-sm text-gray-700 bg-red-50 p-3 rounded-lg border border-red-200">
                  <span className="font-medium">Keterangan Penolakan:</span>{" "}
                  {keteranganBukti}
                </div>
              )}
            </div>
          )}

          {/* Footer */}
          <div className="mt-6 space-y-4">
            {showKeterangan && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Keterangan Penolakan
                </label>
                <textarea
                  value={keterangan}
                  onChange={(e) => setKeterangan(e.target.value)}
                  rows="3"
                  className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-[#AD2426] focus:border-[#AD2426]"
                  placeholder="Tuliskan alasan penolakan..."
                />
              </div>
            )}

            <div className="flex justify-between items-center">
              {role === "tim_verifikasi" && (
                <div className="flex gap-3">
                  <button
                    disabled={loading}
                    onClick={() => handleUpdateStatus("ST-001")}
                    className="px-4 py-2 text-sm font-medium rounded-lg 
                      bg-green-500 text-white hover:bg-green-600 
                      disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    Terima
                  </button>
                  <button
                    disabled={loading}
                    onClick={handleTolakClick}
                    className="px-4 py-2 text-sm font-medium rounded-lg 
                      bg-red-500 text-white hover:bg-red-600 
                      disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    {showKeterangan ? "Kirim Tolak" : "Tolak"}
                  </button>
                </div>
              )}

              <button
                onClick={handleClose}
                className="px-5 py-2 rounded-lg font-medium bg-gray-200 text-gray-700 
                hover:bg-gray-300 transition"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PreviewModal;
