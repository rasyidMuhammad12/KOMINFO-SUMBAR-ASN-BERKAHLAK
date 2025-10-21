// src/Pages/Dashboard/DashboardContent.jsx
import { useState, useEffect } from "react";
import { LuCompass, LuFileText, LuFileX } from "react-icons/lu";
import { Link } from "react-router-dom";
import logo1 from "../../../../assets/logo1.png";
import axiosClient from "../../../../Service/axiosClient";
import { toast } from "react-toastify";
import { FiTrash2 } from "react-icons/fi";
import Modal from "../../../../Components/Modal";

const DashboardContent = ({ username }) => {
  const [opdList, setOpdList] = useState([]);
  const [berita, setBerita] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const opdPerPage = 10;

  // Statistik
  const [stats, setStats] = useState({
    total_opd: 0,
    total_berita_status_Draft: 0,
    total_berita_status_Publish: 0,
    total_berita_status_Dibatalkan: 0,
  });

  // Modal
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  // Fetch OPD
  useEffect(() => {
    const fetchOpd = async () => {
      try {
        const res = await axiosClient.get("/opd");
        setOpdList(res.data.data || res.data);
      } catch (error) {
        console.error("Gagal ambil data OPD:", error);
      }
    };
    fetchOpd();
  }, []);

  // Fetch Berita
  useEffect(() => {
    const fetchBerita = async () => {
      try {
        const res = await axiosClient.get("/berita");
        const published = (res.data.data || res.data).filter(
          (b) => b.status_berita?.status_berita === "Publish"
        );
        setBerita(published);
      } catch (error) {
        console.error("Gagal ambil berita:", error);
      }
    };
    fetchBerita();
  }, []);

  // Fetch Statistik Card
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axiosClient.get("/card-admin");
        setStats(res.data);
      } catch (error) {
        console.error("Gagal ambil data statistik:", error);
      }
    };
    fetchStats();
  }, []);

  // Pagination OPD
  const filteredOpd = opdList.filter((opd) =>
    opd.nama_opd.toLowerCase().includes(search.toLowerCase())
  );
  const indexOfLast = currentPage * opdPerPage;
  const indexOfFirst = indexOfLast - opdPerPage;
  const currentOpd = filteredOpd.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredOpd.length / opdPerPage);

  // Modal delete
  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setShowModal(true);
  };

  const confirmDelete = async () => {
    try {
      await axiosClient.delete(`/berita/${selectedId}`);
      setBerita((prev) => prev.filter((b) => b.id !== selectedId));
      toast.success("Berita berhasil dihapus");
    } catch (error) {
      console.error("Gagal hapus berita:", error);
      toast.error("Gagal menghapus berita");
    } finally {
      setShowModal(false);
      setSelectedId(null);
    }
  };

  return (
    <div className="rounded-2xl mb-6">
      {/* Header */}
      <div className="bg-[#AD2426] p-3 rounded-xl">
        <div>
          <h1 className="text-white text-sm">Selamat datang</h1>
          <span className="text-white font-semibold text-2xl">{username}</span>
        </div>

        {/* Statistik Card */}
        <div className="mt-8 grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl p-4 shadow hover:shadow-lg transition duration-300">
            <LuCompass size={22} className="text-[#AD2426] mb-2 " />
            <h1 className="text-xl font-bold">{stats.total_opd}</h1>
            <p className="text-sm text-gray-500">Organisasi Perangkat Daerah</p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow hover:shadow-lg transition duration-300">
            <LuFileText size={22} className="text-[#AD2426] mb-2" />
            <h1 className="text-xl font-bold">{stats.total_berita_status_Publish}</h1>
            <p className="text-sm text-gray-500">Berita Publish</p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow hover:shadow-lg transition duration-300">
            <LuFileText size={22} className="text-[#AD2426] mb-2" />
            <h1 className="text-xl font-bold">{stats.total_berita_status_Draft}</h1>
            <p className="text-sm text-gray-500">Berita Draft</p>
          </div>

        </div>
      </div>

      {/* Layout OPD + Berita */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-6 mx-auto">
        {/* OPD Section */}
        <div className="max-h-[100px] min-h-[390px] overflow-y-auto custom-scrollbar pr-3">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-lg">Daftar OPD</h2>
            <input
              type="text"
              placeholder="Cari nama OPD..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-gray-100 rounded-lg px-3 pr-15 py-2 text-sm focus:outline-none"
            />
          </div>

          <div className="overflow-hidden rounded-lg border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-[#AD2426] text-white">
                <tr>
                  <th className="px-4 py-2 text-left font-medium">Logo</th>
                  <th className="px-4 py-2 text-left font-medium">Nama OPD</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {currentOpd.map((opd) => (
                  <tr key={opd.id} className="hover:bg-gray-50">
                    <td className="px-4 py-2">
                      <img
                        src={logo1}
                        alt="logo"
                        className="w-6 h-6 object-contain"
                      />
                    </td>
                    <td className="px-4 py-2">{opd.nama_opd}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-4 gap-2">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1.5 text-sm rounded-full transition ${
                  currentPage === i + 1
                    ? "bg-[#AD2426] text-white shadow"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Berita Section */}
        <div className="max-h-[100px] min-h-[390px] overflow-y-auto custom-scrollbar pr-3">
          <h2 className="font-semibold text-lg mb-4">Berita Terpublish</h2>
          <div className="space-y-4">
            {berita.map((b) => (
              <div
                key={b.id}
                className="flex items-start gap-4 rounded-lg bg-gray-100 p-2"
              >
                <img
                  src={`http://127.0.0.1:8000/storage/${b.gambar1}`}
                  alt={b.judul}
                  className="w-24 h-24 object-cover rounded-md flex-shrink-0"
                  onError={(e) => (e.target.src = logo1)}
                />

                <div className="flex flex-col flex-1">
                  <h3 className="font-semibold text-gray-800 text-sm md:text-lg line-clamp-2">
                    {b.judul}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Oleh <span className="font-medium">{b.penulis}</span> •{" "}
                    {new Date(b.tanggal).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>

                  <div className="mt-3 flex gap-2">
                    <Link
                      to={`/berita/${b.id}`}
                      className="px-3 py-1.5 text-sm bg-[#AD2426] text-white rounded-lg transition"
                    >
                      Baca Selengkapnya
                    </Link>
                    <button
                      onClick={() => handleDeleteClick(b.id)}
                      className="px-3 py-1.5 text-sm bg-gray-200 text-[#AD2426] rounded-lg transition"
                    >
                      <FiTrash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal Confirm */}
      <Modal
        show={showModal}
        type="confirm"
        title="Konfirmasi Hapus"
        message="Apakah kamu yakin ingin menghapus berita ini?"
        onConfirm={confirmDelete}
        onClose={() => setShowModal(false)}
      />
    </div>
  );
};

export default DashboardContent;
