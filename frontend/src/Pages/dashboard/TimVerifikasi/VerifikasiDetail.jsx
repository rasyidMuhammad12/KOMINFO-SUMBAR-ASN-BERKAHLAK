import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axiosClient from "../../../Service/axiosClient";
import PreviewModal from "../../../Components/PreviewModal";

const DetailOpd = () => {
  const { id } = useParams();
  const [uploads, setUploads] = useState({});
  const [loading, setLoading] = useState(true);
  const [opdName, setOpdName] = useState("");
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedBukti, setSelectedBukti] = useState(null);

  const kriteriaList = [
    { id: "KR-001", nama: "Penggunaan logo BerAKHLAK ...", max: 5, poin: 2 },
    { id: "KR-002", nama: "Penyisipan informasi ...", max: 2, poin: 5 },
    { id: "KR-003", nama: "Penulisan panduan perilaku ...", max: 5, poin: 2 },
    { id: "KR-004", nama: "Pemutaran video panduan perilaku ...", max: 4, poin: 5 },
    { id: "KR-005", nama: "Pemberian apresiasi ...", max: 1, poin: 30 },
    { id: "KR-006", nama: "Pembacaan Core Values ASN BerAKHLAK", max: 4, poin: 5 },
  ];

  const statusMapping = {
    "ST-001": "diterima",
    "ST-002": "diproses",
    "ST-003": "ditolak",
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axiosClient.get("/form-opd/all-data");
        let allData = res.data.data || [];

        // Perbaikan utama: Samakan tipe ID
        let filtered = allData.filter(
          (item) => String(item.id_user) === String(id)
        );

       ;

        if (filtered.length > 0) {
          setOpdName(filtered[0].nama);
        } else {
          // Fallback jika belum ada form, ambil nama dari user
          const userRes = await axiosClient.get("/user");
          const opdUser = userRes.data.find((u) => String(u.id) === String(id));
          setOpdName(opdUser ? opdUser.nama : "Tidak diketahui");
        }

        // Filter bulan & tahun (kalau data ada)
        let monthFiltered = filtered;
        if (selectedMonth) {
          monthFiltered = monthFiltered.filter(
            (item) => Number(item.bulan) === Number(selectedMonth)
          );
        }
        if (selectedYear) {
          monthFiltered = monthFiltered.filter(
            (item) => Number(item.tahun) === Number(selectedYear)
          );
        }

        // Fallback jika filter bulan/tahun hasilnya kosong
        if (filtered.length > 0 && monthFiltered.length === 0) {
          console.warn("⚠️ Tidak ada data di bulan/tahun ini. Tampilkan semua data OPD.");
          monthFiltered = filtered;
        }

        // Buat struktur upload kosong per kriteria
        let newUploads = {};
        kriteriaList.forEach((k) => {
          newUploads[k.id] = Array(k.max).fill(null);
        });

        // Masukkan bukti dari API ke struktur upload
        monthFiltered.forEach((form) => {
          form.details.forEach((d) => {
            const fileData = {
              id: d.id,
              url: d.file,
              status: d.status,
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

    fetchData();
  }, [id, selectedMonth, selectedYear]);

  if (loading) {
    return (
      <div className="p-6">
        <p className="p-3 bg-[#AD2426] text-white m-4 w-95 rounded-md text-center font-space">tunggu sebentar yaa..</p>
      </div>
    );
  }

  return (
    <div className="py-20 px-4 md:px-20 min-h-screen font-space">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between md:items-center mb-6 gap-4">
        <h1 className="text-xl md:text-2xl font-bold text-gray-800">
          <span className="text-[#AD2426]">{opdName || "Tidak diketahui"}</span>
        </h1>

        <div className="flex flex-col md:flex-row gap-2">
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="bg-white px-3 py-2 rounded-md text-sm"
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
            className="px-3 py-2 rounded-md bg-white text-sm"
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
        <table className="w-full min-w-[600px] text-sm border border-gray-300 rounded-lg overflow-hidden">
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
                                    ? "bg-green-500"
                                    : bukti.status === "ST-003"
                                    ? "bg-red-600"
                                    : "bg-yellow-500"
                                } text-white px-3 py-1 rounded-md`}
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

export default DetailOpd;
