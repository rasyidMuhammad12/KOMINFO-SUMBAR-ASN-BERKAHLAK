import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axiosClient from "../Service/axiosClient"; // sesuaikan path
import { HiArrowSmLeft } from "react-icons/hi";
import { Link } from "react-router-dom";

const Preview = () => {
  const { id } = useParams();
  const [berita, setBerita] = useState(null);

  useEffect(() => {
    const fetchBerita = async () => {
      try {
        const res = await axiosClient.get(`/berita/${id}`);
        setBerita(res.data); // ✅ langsung ambil object
      } catch (err) {
        console.error("❌ Gagal fetch berita:", err);
      }
    };
    fetchBerita();
  }, [id]);

  if (!berita) return <p className="p-6"></p>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-10 font-space">
      {/* Bagian Kiri - Berita Utama */}
      <div className="md:col-span-2">
        <div className="flex ">
          <Link to="/dashboard/AdminDashboard">
          <HiArrowSmLeft size={26} className="mt-1 mr-4"  />
          </Link>
           <h1 className="text-3xl font-bold mb-6">Preview</h1>
           </div>
       

        <img
          src={`http://127.0.0.1:8000/storage/${berita.gambar1}`}
          alt={berita.judul}
          className="w-full rounded-md mb-6"
        />
        <div className="flex gap-4 mb-6">
            <img
            src={`http://127.0.0.1:8000/storage/${berita.gambar2}`}
            alt=''
            className="w-full rounded-md mb-6 object-cover max-h-[400px] sm:max-h-[500px]"
          />
          <img
            src={`http://127.0.0.1:8000/storage/${berita.gambar3}`}
            alt=''
            className="w-full rounded-md mb-6 object-cover max-h-[400px] sm:max-h-[500px]"
          />
          </div>

        <span className="uppercase text-xs font-semibold text-gray-600 tracking-widest">
          {berita.status_berita?.status_berita || "Umum"}
        </span>
         <p className="text-sm text-gray-500">
          {new Date(berita.tanggal).toLocaleDateString("id-ID")} —{" "}
          <span className="font-medium">{berita.penulis || "Admin"}</span>
        </p>

        <h1 className="text-4xl font-bold leading-snug mt-2 mb-4">
          {berita.judul}
        </h1>

        <div
          className="text-gray-700 text-lg leading-relaxed mb-6"
          dangerouslySetInnerHTML={{ __html: berita.artikel }}
        />

       
      </div>

      {/* Bagian Kanan - Rekomendasi */}
      <aside className="space-y-6">
        <h2 className="font-semibold text-lg border-b pb-2">
          Rekomendasi Berita
        </h2>
        <p className="text-sm text-gray-500">Belum ada rekomendasi</p>
      </aside>
    </div>
  );
};

export default Preview;
