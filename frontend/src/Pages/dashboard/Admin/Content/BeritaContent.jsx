import { useState } from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import { HiFolder } from "react-icons/hi";
import { FiX } from "react-icons/fi";
import axiosClient from "../../../../Service/axiosClient";
import Modal from "../../../../Components/Modal";

const BeritaContent = () => {
  const [judul, setJudul] = useState("");
  const [penulis, setPenulis] = useState("");
  const [artikel, setArtikel] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [gambar, setGambar] = useState([]);
  const [loading, setLoading] = useState(false);

  // 👉 Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [modalType, setModalType] = useState("success"); // success | error | confirm

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      setModalType("error");
      setModalMessage("Session expired, silakan login ulang.");
      setModalOpen(true);
      return;
    }

    if (!judul.trim() || !penulis.trim() || !artikel.trim() || !tanggal) {
      setModalType("error");
      setModalMessage("Semua field wajib diisi kecuali gambar.");
      setModalOpen(true);
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("judul", judul);
      formData.append("penulis", penulis);
      formData.append("tanggal", tanggal);
      formData.append("artikel", artikel);

      gambar.forEach((file, index) => {
        if (file) formData.append(`gambar${index + 1}`, file);
      });

      await axiosClient.post("/berita", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setModalType("success");
      setModalMessage("Berita berhasil disimpan!");
      setModalOpen(true);

      setJudul("");
      setPenulis("");
      setTanggal("");
      setArtikel("");
      setGambar([]);
    } catch (err) {
      console.error("❌ Error simpan berita:", err.response?.data || err.message);

      setModalType("error");

      if (err.response?.status === 401) {
        setModalMessage("Session expired, silakan login ulang.");
        localStorage.clear();
        window.location.href = "/login";
      } else if (err.response?.status === 413) {
        setModalMessage("File terlalu besar, maksimal 2MB per gambar.");
      } else if (err.response?.status === 422) {
        setModalMessage("Data tidak valid: " + (err.response?.data?.message || "Periksa input Anda."));
      } else {
        setModalMessage(err.response?.data?.message || "Gagal menyimpan berita, coba lagi.");
      }
      setModalOpen(true);
    } finally {
      setLoading(false);
    }
  };

  const modules = {
    toolbar: [
      ["bold", "italic", "underline", "strike"],
      [{ header: [1, 2, false] }],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link"],
    ],
  };

  const formats = ["header", "bold", "italic", "underline", "strike", "list", "link"];

  const handleRemoveImage = (index) => {
    const files = [...gambar];
    files[index] = null;
    setGambar(files);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-10">
      {/* ✅ Pakai Modal dari file Modal.jsx */}
      <Modal
        show={modalOpen}
        onClose={() => setModalOpen(false)}
        type={modalType}
        title={modalType === "success" ? "Berhasil" : modalType === "error" ? "Gagal" : "Konfirmasi"}
        message={modalMessage}
        onConfirm={() => {
          console.log("Konfirmasi delete / aksi lain di sini");
          setModalOpen(false);
        }}
      />

      <form onSubmit={handleSubmit} className="flex flex-col space-y-6">
        {/* Penulis */}
        <div className="flex gap-3 border-b border-gray-300 pb-3">
          <h1 className="font-semibold text-sm text-gray-400">Penulis</h1>
          <input
            type="text"
            value={penulis}
            onChange={(e) => setPenulis(e.target.value)}
            placeholder="ex: John Doe"
            className="w-full text-black font-semibold text-sm outline-none focus:ring-0"
            disabled={loading}
          />
        </div>

        {/* Judul */}
        <div className="border-b border-gray-300 pb-4 mb-4">
          <input
            type="text"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
            placeholder="Judul berita : "
            className="w-full text-sm font-bold placeholder-black border-none outline-none focus:ring-0"
            disabled={loading}
          />
        </div>

        {/* Tanggal */}
        <div className="mb-4">
          <label className="block text-sm font-semibold mb-2">Tanggal</label>
          <input
            type="date"
            value={tanggal}
            onChange={(e) => setTanggal(e.target.value)}
            className="w-full border rounded-md px-3 py-2 text-sm"
            disabled={loading}
          />
        </div>

        {/* Upload Gambar */}
        <div className="mb-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="relative">
              <label className="block text-sm font-semibold mb-2">Gambar {i + 1}</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const files = [...gambar];
                  files[i] = e.target.files[0];
                  setGambar(files);
                }}
                disabled={loading}
              />
              {gambar[i] && (
                <div className="relative mt-2">
                  <img
                    src={URL.createObjectURL(gambar[i])}
                    alt={`preview${i + 1}`}
                    className="max-h-40 rounded-md shadow-md"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(i)}
                    className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 hover:bg-red-700"
                  >
                    <FiX size={16} />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Artikel */}
        <div className="mt-2">
          <ReactQuill
            theme="snow"
            value={artikel}
            onChange={setArtikel}
            modules={modules}
            formats={formats}
            placeholder="Tulis isi berita di sini..."
            className="[&_.ql-container]:border rounded-md [&_.ql-editor]:min-h-[200px] sm:[&_.ql-editor]:min-h-[250px] md:[&_.ql-editor]:min-h-[300px] text-sm sm:text-base"
            readOnly={loading}
          />
        </div>

        {/* Footer */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="px-5 flex py-3 bg-[#AD2426] gap-3 text-white text-sm font-semibold rounded-lg hover:bg-[#911d1f] transition disabled:opacity-50"
          >
            {loading ? "Menyimpan..." : "Simpan"}
            <div className="pl-2 border-l border-white/30">
              <HiFolder size={22} />
            </div>
          </button>
        </div>
      </form>
    </div>
  );
};

export default BeritaContent;
