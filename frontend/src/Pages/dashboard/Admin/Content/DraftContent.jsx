import { useState, useEffect } from "react";
import { FiEye, FiEdit2, FiTrash2, FiUpload } from "react-icons/fi";
import { Link } from "react-router-dom";
import axiosClient from "../../../../Service/axiosClient";
import { toast } from "react-toastify";
import EditDraftModal from "../../../../Components/EditDraftModal";

const DraftContent = ({ setDraftCount }) => {
  const [drafts, setDrafts] = useState([]);
  const [role, setRole] = useState("");
  const [selectedDraft, setSelectedDraft] = useState(null);

  // ✅ Ambil role langsung dari localStorage (diset saat login)
  useEffect(() => {
    const storedRole = localStorage.getItem("role");
    if (storedRole) {
      setRole(storedRole.toLowerCase());
    }
  }, []);

  const fetchDrafts = async () => {
    try {
      const res = await axiosClient.get("/berita");
      const draftData = res.data
        .filter((item) => item.status_berita?.status_berita === "Draft")
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      setDrafts(draftData);
      setDraftCount(draftData.length);
    } catch (err) {
      console.error("❌ Gagal fetch draft:", err);
    }
  };

  useEffect(() => {
    fetchDrafts();
  }, [setDraftCount]);

  const handleDelete = async (id) => {
    try {
      await axiosClient.delete(`/berita/${id}`);
      toast.success("✅ Draft berhasil dihapus!");
      fetchDrafts();
    } catch (err) {
      console.error("❌ Gagal menghapus draft:", err);
      toast.error("❌ Gagal menghapus draft!");
    }
  };

  const handlePublish = async (id) => {
    try {
      await axiosClient.put(`/berita/${id}/status`, {
        id_status_berita: "STBT-001",
      });
      toast.success("✅ Draft berhasil dipublish!");
      fetchDrafts();
    } catch (err) {
      console.error("❌ Gagal publish draft:", err);
      toast.error("❌ Gagal publish draft!");
    }
  };

  return (
    <div className="p-2">
      <p className="text-gray-600 mb-6 text-xs font-semibold">
        Halaman ini digunakan untuk menyimpan konten yang masih berupa draft. Kamu bisa melanjutkan mengedit atau mempublikasikan draft dari sini.
      </p>

      <div className="space-y-4">
        {drafts.map((draft) => (
          <div
            key={draft.id}
            className="flex flex-col sm:flex-row sm:items-center gap-4 bg-gray-50 rounded-xl p-3"
          >
            <img
              src={`http://127.0.0.1:8000/storage/${draft.gambar1}`}
              alt={draft.judul}
              className="w-full sm:w-24 h-40 sm:h-20 object-cover rounded-lg"
              onError={(e) => (e.target.src = "/fallback.jpg")}
            />

            <div className="flex-1">
              <h3 className="font-semibold text-base sm:text-lg">{draft.judul}</h3>
              <p
                className="text-gray-500 text-sm line-clamp-2"
                dangerouslySetInnerHTML={{ __html: draft.artikel }}
              />
            </div>

            <div className="flex flex-wrap gap-2 sm:gap-3 text-white">
              {/* ✅ tombol preview selalu muncul */}
              <Link to={`/preview/${draft.id}`}>
                <button className="flex items-center gap-2 bg-blue-600 px-2 py-1 rounded-md text-sm hover:bg-blue-700 transition">
                  <FiEye size={16} /> preview
                </button>
              </Link>

              {/* ✅ Tombol edit/delete/publish hanya muncul jika BUKAN super_admin */}
              {role !== "super_admin" && (
                <>
                  <button
                    className="flex items-center gap-2 bg-indigo-500 px-2 py-1 rounded-md text-sm hover:bg-indigo-600 transition"
                    onClick={() => setSelectedDraft(draft)}
                  >
                    <FiEdit2 size={16} /> edit
                  </button>

                  <button
                    className="flex items-center gap-2 bg-red-600 px-2 py-1 rounded-md text-sm hover:bg-red-700 transition"
                    onClick={() => handleDelete(draft.id)}
                  >
                    <FiTrash2 size={16} /> delete
                  </button>

                  <button
                    className="flex items-center gap-2 bg-green-600 px-2 py-1 rounded-md text-sm hover:bg-green-700 transition"
                    onClick={() => handlePublish(draft.id)}
                  >
                    <FiUpload size={16} /> publish
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {selectedDraft && (
        <EditDraftModal
          draft={selectedDraft}
          onClose={() => setSelectedDraft(null)}
          onUpdated={fetchDrafts}
        />
      )}
    </div>
  );
};

export default DraftContent;
