import React, { useState, useEffect } from "react";
import axiosClient from "../../../Service/axiosClient";

const UploadTab = () => {
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [uploads, setUploads] = useState({});
  const [alert, setAlert] = useState(null); // ⬅️ state untuk alert

  const kriteriaList = [
    { id: "KR-001", nama: "Penggunaan logo BerAKHLAK...", max: 5, poin: 2 },
    { id: "KR-002", nama: "Penyisipan informasi...", max: 2, poin: 5 },
    { id: "KR-003", nama: "Penulisan panduan perilaku...", max: 5, poin: 2 },
    { id: "KR-004", nama: "Pemutaran video panduan...", max: 4, poin: 5 },
    { id: "KR-005", nama: "Pemberian apresiasi...", max: 1, poin: 30 },
    { id: "KR-006", nama: "Pembacaan Core Values...", max: 4, poin: 5 },
  ];

  useEffect(() => {
    const now = new Date();
    setSelectedMonth(now.getMonth() + 1);
    setSelectedYear(now.getFullYear());
  }, []);

  // Ambil data upload lama
  useEffect(() => {
    if (selectedMonth && selectedYear) {
      axiosClient
        .post(`/form_opd/bulan`, { bulan: selectedMonth, tahun: selectedYear })
        .then((res) => {
          const data = res.data.data || [];
          let newUploads = {};
          kriteriaList.forEach((k) => {
            newUploads[k.id] = Array(k.max).fill(null);
          });

          data.forEach((form) => {
            form.details.forEach((d) => {
              const fileData = {
                name: d.file.split("/").pop(),
                rawFile: null,
                status: d.id_status === "ST-002" ? "Di Proses" : "Terkirim",
                poin: d.nilai_poin || 0,
              };
              const existing = newUploads[d.id_kriteria];
              if (existing) {
                const idx = existing.findIndex((x) => x === null);
                if (idx !== -1) existing[idx] = fileData;
              }
            });
          });

          setUploads(newUploads);
        })
        .catch((err) => {
          console.error("❌ Error fetch uploads:", err);
          showAlert("Gagal memuat data upload dari server", "error");
        });
    }
  }, [selectedMonth, selectedYear]);

  const handleFileChange = (kriteriaId, index, file) => {
    if (!file) return;
    setUploads((prev) => {
      const updated = { ...prev };
      if (!updated[kriteriaId]) updated[kriteriaId] = [];
      updated[kriteriaId][index] = {
        name: file.name,
        rawFile: file,
        status: "Menunggu Submit",
        poin: 0,
      };
      return updated;
    });
  };

  const handleRemoveFile = (kriteriaId, index) => {
    setUploads((prev) => {
      const updated = { ...prev };
      if (updated[kriteriaId]) updated[kriteriaId][index] = null;
      return updated;
    });
  };

  const handleSubmit = async () => {
    if (!selectedMonth || !selectedYear) {
      showAlert("⚠️ Pilih bulan dan tahun terlebih dahulu!", "warning");
      return;
    }

    try {
      for (const kriteriaId in uploads) {
        const files = uploads[kriteriaId];
        if (files) {
          for (let i = 0; i < files.length; i++) {
            const fileObj = files[i];
            if (fileObj && fileObj.rawFile && fileObj.status !== "Terkirim") {
              const formData = new FormData();
              formData.append("id_kriteria", kriteriaId);
              formData.append("file", fileObj.rawFile);
              formData.append("bulan", selectedMonth);
              formData.append("tahun", selectedYear);

              await axiosClient.post("/form_opd", formData, {
                headers: { "Content-Type": "multipart/form-data" },
              });

              setUploads((prev) => {
                const updated = { ...prev };
                updated[kriteriaId][i] = { ...fileObj, status: "Terkirim" };
                return updated;
              });
            }
          }
        }
      }
      showAlert("✅ Semua file berhasil dikirim ke server!", "success");
    } catch (error) {
      console.error("❌ Gagal upload:", error);
      showAlert(
        error.response?.data?.message || "Upload gagal, silakan coba lagi.",
        "error"
      );
    }
  };

  // Fungsi helper untuk alert
    const showAlert = (message, type = "info") => {
    setAlert({ message, type });
    setTimeout(() => setAlert(null), 3000); // auto close 3 detik
  };

  return (
    <>
      {/* ✅ Alert custom */}
      {alert && (
        <div
          className={`fixed top-5 right-5 px-4 py-3 rounded-lg shadow-lg text-white text-sm transition ${
            alert.type === "success"
              ? "bg-green-600"
              : alert.type === "error"
              ? "bg-red-600"
              : alert.type === "warning"
              ? "bg-yellow-500 text-black"
              : "bg-gray-700"
          }`}
        >
          {alert.message}
        </div>
      )}

      {/* Filter Bulan & Tahun */}
      <div className="flex gap-4 mb-6 justify-end">
        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="border px-3 py-2 rounded-lg"
        >
          <option value="">Pilih Bulan</option>
          {[
            "Januari","Februari","Maret","April","Mei","Juni",
            "Juli","Agustus","September","Oktober","November","Desember",
          ].map((nama, idx) => (
            <option key={idx} value={idx + 1}>{nama}</option>
          ))}
        </select>

        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          className="border px-3 py-2 rounded-lg"
        >
          <option value="">Pilih Tahun</option>
          {[2024, 2025, 2026].map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      {/* Tabel Kriteria */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm border border-gray-300 rounded-lg overflow-hidden">
          <thead className="bg-[#AD2426] text-white">
            <tr>
              <th className="px-4 py-3 text-center border border-gray-300">Kriteria</th>
              <th className="px-4 py-3 text-center border border-gray-300">Max Upload</th>
              <th className="px-4 py-3 text-center border border-gray-300">Poin/Gambar</th>
              <th className="px-4 py-3 text-center border border-gray-300">Upload Bukti</th>
            </tr>
          </thead>
          <tbody>
            {kriteriaList.map((k, idx) => (
              <tr key={k.id} className={`${idx % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-gray-100`}>
                <td className="border border-gray-300 px-4 py-3">{k.nama}</td>
                <td className="border border-gray-300 px-4 py-3 text-center">{k.max}</td>
                <td className="border border-gray-300 px-4 py-3 text-center">{k.poin}</td>
                <td className="border border-gray-300 px-4 py-3">
                  <div className="flex flex-wrap gap-x-2 gap-y-5">
                    {Array.from({ length: k.max }).map((_, i) => {
                      const uploadedFile = uploads[k.id]?.[i] || null;
                      return (
                        <div key={i} className="flex flex-col">
                          <label className="cursor-pointer">
                            <input
                              type="file"
                              className="hidden"
                              disabled={!!uploadedFile}
                              onChange={(e) =>
                                handleFileChange(k.id, i, e.target.files[0])
                              }
                            />
                            <span
                              className={`px-3 py-2 rounded-md text-xs font-medium transition ${
                                uploadedFile
                                  ? "bg-gray-400 cursor-not-allowed"
                                  : "bg-[#AD2426] text-white hover:bg-red-700"
                              }`}
                            >
                              Upload
                            </span>
                          </label>
                          {uploadedFile && (
                            <div className="text-xs text-gray-600 flex gap-2 mt-2 items-center bg-gray-100 px-2 py-1 rounded-md">
                              {uploadedFile.name} -{" "}
                              <span
                                className={`italic ${
                                  uploadedFile.status === "Terkirim"
                                    ? "text-green-600"
                                    : "text-yellow-600"
                                }`}
                              >
                                {uploadedFile.status}
                              </span>
                              {uploadedFile.status !== "Terkirim" && (
                                <button
                                  onClick={() => handleRemoveFile(k.id, i)}
                                  className="text-red-600 hover:text-red-800 ml-1"
                                >
                                  ✖
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Submit Button */}
      <div className="mt-8 flex justify-end">
        <button
          onClick={handleSubmit}
          className="flex items-center gap-2 px-8 py-3 rounded-lg font-semibold transition bg-[#AD2426] text-white hover:bg-red-700"
        >
          Submit
        </button>
      </div>
    </>
  );
};

export default UploadTab;
