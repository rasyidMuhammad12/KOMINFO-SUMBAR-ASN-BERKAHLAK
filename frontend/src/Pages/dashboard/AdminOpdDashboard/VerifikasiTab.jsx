// DetailOpd.jsx
import React, { useEffect, useState } from "react";
import axiosClient from "../../../Service/axiosClient";
import PreviewModal from "../../../Components/PreviewModal";

const VerifikasiTab = () => {
  const [uploads, setUploads] = useState({});
  const [loading, setLoading] = useState(true);
  const [opdName, setOpdName] = useState("");
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedBukti, setSelectedBukti] = useState(null);

  // ✅ user login
  const user = JSON.parse(localStorage.getItem("user"));
  const id_user = localStorage.getItem("id_user");

  // daftar kriteria
  const kriteriaList = [
    { id: "KR-001", nama: "Penggunaan logo BerAKHLAK ...", max: 5, poin: 2 },
    { id: "KR-002", nama: "Penyisipan informasi ...", max: 2, poin: 5 },
    { id: "KR-003", nama: "Penulisan panduan perilaku ...", max: 5, poin: 2 },
    { id: "KR-004", nama: "Pemutaran video panduan perilaku ...", max: 4, poin: 5 },
    { id: "KR-005", nama: "Pemberian apresiasi ...", max: 1, poin: 30 },
    { id: "KR-006", nama: "Pembacaan Core Values ASN BerAKHLAK", max: 4, poin: 5 },
  ];

  const statusMapping = {
    "ST-001": "✅ Diterima",
    "ST-002": "⏳ Diproses",
    "ST-003": "❌ Ditolak",
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axiosClient.get("/form-opd/all-data");

        // ✅ filter sesuai user login
        let filtered = res.data.data.filter((item) => item.id_user === id_user);

        if (filtered.length > 0) {
          setOpdName(filtered[0].nama);
        }

        // ✅ filter bulan & tahun
        if (selectedMonth) {
          filtered = filtered.filter((item) => item.bulan == selectedMonth);
        }
        if (selectedYear) {
          filtered = filtered.filter((item) => item.tahun == selectedYear);
        }

        // mapping ke kriteria
        let newUploads = {};
        kriteriaList.forEach((k) => {
          newUploads[k.id] = Array(k.max).fill(null);
        });

        filtered.forEach((form) => {
          form.details.forEach((d) => {
            const fileData = {
              id: d.id,
              url: d.file,
              status: d.status,
              nilai_poin: d.nilai_poin,
              name: d.file?.split("/").pop(),
            };

            const existing = newUploads[d.id_kriteria];
            if (existing) {
              const idx = existing.findIndex((x) => x === null);
              if (idx !== -1) existing[idx] = fileData;
            }
          });
        });

        setUploads(newUploads);
      } catch (err) {
        console.error("❌ Gagal fetch:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id_user) {
      fetchData();
    } else {
      console.error("⚠️ id_user kosong, kemungkinan localStorage belum ada data user!");
      setLoading(false);
    }
  }, [id_user, selectedMonth, selectedYear]);

  if (loading) {
    return (
      <div className="p-6">
        <p>Loading data...</p>
      </div>
    );
  }

  return (
    <div className="py-5 min-h-screen font-space ">
      {/* Header */}
      <div className=" mb-6">
        

        {/* filter */}
        <div className="flex gap-3">
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="border px-3 py-2 rounded-md bg-white shadow-sm text-sm"
          >
            <option value="">Pilih Bulan</option>
            {[
              "Januari","Februari","Maret","April","Mei","Juni",
              "Juli","Agustus","September","Oktober","November","Desember",
            ].map((nama, idx) => (
              <option key={idx} value={idx + 1}>
                {nama}
              </option>
            ))}
          </select>

          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="border px-3 py-2 rounded-md bg-white shadow-sm text-sm"
          >
            <option value="">Pilih Tahun</option>
            {[2024, 2025, 2026].map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Tabel */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm border border-gray-300 rounded-lg overflow-hidden">
          <thead className="bg-[#AD2426] text-white">
            <tr>
              <th className="px-4 py-3 text-left border">Kriteria</th>
              <th className="px-4 py-3 text-center border">Max Upload</th>
              <th className="px-4 py-3 text-center border">Poin/Gambar</th>
              <th className="px-4 py-3 text-center border">Bukti Upload</th>
            </tr>
          </thead>
          <tbody>
            {kriteriaList.map((k, idx) => (
              <tr
                key={k.id}
                className={`${idx % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-gray-100`}
              >
                <td className="px-4 py-3 border">{k.nama}</td>
                <td className="px-4 py-3 border text-center">{k.max}</td>
                <td className="px-4 py-3 border text-center">{k.poin}</td>
                <td className="px-4 py-3 border">
                  <div className="flex flex-wrap gap-2">
                    {Array.from({ length: k.max }).map((_, i) => {
                      const bukti = uploads[k.id]?.[i];
                      return (
                        <div
                          key={i}
                          className="text-xs flex items-center gap-2 bg-gray-200 px-2 py-2 rounded"
                        >
                          {bukti ? (
                            <>
                              <button
                                onClick={() => setSelectedBukti(bukti)}
                                className="bg-[#AD2426] text-white px-3 py-1 rounded hover:bg-red-700 text-sm"
                              >
                                Lihat
                              </button>
                              <span
                                className={`${
                                  bukti.status === "ST-001"
                                    ? "text-white bg-green-500 px-3 py-1 rounded-md"
                                    : bukti.status === "ST-003"
                                    ? "text-white bg-red-600 px-3 py-1 rounded-md"
                                    : "text-white bg-yellow-500 px-3 py-1 rounded-md "
                                }`}
                              >
                                {statusMapping[bukti.status] || bukti.status}
                              </span>
                            </>
                          ) : (
                            <span className="text-gray-400 italic">Kosong</span>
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

      {/* Modal Preview */}
      <PreviewModal
        imageUrl={selectedBukti?.url}
        buktiId={selectedBukti?.id}
        onClose={() => setSelectedBukti(null)}
      />
    </div>
  );
};

export default VerifikasiTab;
