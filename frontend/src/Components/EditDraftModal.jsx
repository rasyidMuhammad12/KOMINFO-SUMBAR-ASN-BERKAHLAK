import { FiX } from "react-icons/fi";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import { useState } from "react";
import { toast } from "react-toastify";
import axiosClient from "../Service/axiosClient";

const EditDraftModal = ({ draft, onClose, onUpdated }) => {
  const [judul, setJudul] = useState(draft?.judul || "");
  const [penulis, setPenulis] = useState(draft?.penulis || "");
  const [tanggal, setTanggal] = useState(draft?.tanggal || "");
  const [artikel, setArtikel] = useState(draft?.artikel || "");
  const [gambar, setGambar] = useState([]);
  const [loading, setLoading] = useState(false);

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

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!draft?.id) return;

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("judul", judul);
      formData.append("penulis", penulis);
      formData.append("tanggal", tanggal);
      formData.append("artikel", artikel);
      formData.append("_method", "put");

      gambar.forEach((file, index) => {
        if (file) formData.append(`gambar${index + 1}`, file);
      });

      await axiosClient.post(`/berita/${draft.id}/edit`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("✅ Draft berhasil diperbarui!");
      onUpdated();
      onClose();
    } catch (err) {
      console.error("❌ Gagal update draft:", err);
      toast.error("❌ Gagal update draft!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl p-6 relative max-h-[90vh] overflow-y-auto transition-transform animate-[fadeIn_0.3s_ease]">
        {/* Close Button */}
        <button
          className="absolute top-4 right-4 text-gray-500 hover:text-red-600 transition"
          onClick={onClose}
        >
          <FiX size={22} />
        </button>

        {/* Title */}
        <h2 className="text-xl font-semibold mb-6 text-gray-800 border-b pb-3">✏️ Edit Draft Berita</h2>

        {/* Form */}
        <form onSubmit={handleUpdate} className="flex flex-col space-y-5">
          {/* Penulis */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Penulis</label>
            <input
              type="text"
              value={penulis}
              onChange={(e) => setPenulis(e.target.value)}
              placeholder="Nama penulis"
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#AD2426]/50"
            />
          </div>

          {/* Judul */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Judul Berita</label>
            <input
              type="text"
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              placeholder="Judul berita"
              className="w-full border rounded-lg px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#AD2426]/50"
            />
          </div>

          {/* Tanggal */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Tanggal</label>
            <input
              type="date"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#AD2426]/50"
            />
          </div>

          {/* Upload Gambar */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Gambar (maks. 3)</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              {[0, 1, 2].map((i) => (
                <div key={i} className="relative border border-dashed rounded-lg p-3 text-center hover:border-[#AD2426] transition">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const files = [...gambar];
                      files[i] = e.target.files[0];
                      setGambar(files);
                    }}
                    className="w-full text-xs"
                  />
                  {gambar[i] && (
                    <div className="relative mt-2">
                      <img
                        src={URL.createObjectURL(gambar[i])}
                        alt={`preview${i + 1}`}
                        className="max-h-32 w-full object-cover rounded-lg shadow"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(i)}
                        className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 hover:bg-red-700 transition"
                      >
                        <FiX size={14} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Artikel */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Isi Artikel</label>
            <ReactQuill
              theme="snow"
              value={artikel}
              onChange={setArtikel}
              modules={modules}
              formats={formats}
              className="[&_.ql-container]:border [&_.ql-container]:rounded-lg [&_.ql-editor]:min-h-[200px]"
            />
          </div>

          {/* Tombol Submit */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 bg-[#AD2426] text-white rounded-lg hover:bg-red-700 transition disabled:opacity-50"
            >
              {loading ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditDraftModal;
