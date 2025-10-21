import { useParams, useNavigate,Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import axiosClient from "../Service/axiosClient";
import { HiArrowSmLeft } from "react-icons/hi";
import Footer from "../Components/Footer";



const Berita = () => {
  const { id } = useParams();
  const [berita, setBerita] = useState(null);
  const [rekomendasi, setRekomendasi] = useState([]);
   const navigate = useNavigate(); 

  useEffect(() => {
    const fetchBerita = async () => {
      try {
        const res = await axiosClient.get(`/berita/${id}`);
        setBerita(res.data);
      } catch (err) {
        console.error("❌ Gagal fetch berita:", err);
      }
    };
    fetchBerita();
  }, [id]);

  useEffect(() => {
    const fetchRekomendasi = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/api/berita");

        const publishedNews = res.data
          .filter(
            (item) =>
              item.status_berita?.status_berita === "Publish" &&
              item.id !== parseInt(id)
          )
          .sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal))
          .slice(0, 5);

        setRekomendasi(publishedNews);
      } catch (err) {
        console.error("❌ Gagal fetch rekomendasi:", err);
      }
    };
    fetchRekomendasi();
  }, [id]);

  if (!berita) return <p className="p-3 bg-[#AD2426] text-white m-4 w-95 rounded-md text-center font-space">tunggu sebentar yaa..</p>;

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 font-space">
        {/* Bagian Kiri - Berita Utama */}
        <div className="md:col-span-2">
          <div className="flex mb-4">
            <button onClick={() => navigate(-1)}>
              <HiArrowSmLeft
                size={26}
                className="mt-1 mr-2 sm:mr-4 text-gray-700"
              />
            </button>
          </div>

          <img
            src={`http://127.0.0.1:8000/storage/${berita.gambar1}`}
            alt=''
            className="w-full rounded-md mb-6 object-cover max-h-[400px] sm:max-h-[500px]"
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
          

          <p className="text-sm text-gray-500">
            {new Date(berita.tanggal).toLocaleDateString("id-ID")} —{" "}
            <span className="font-medium">{berita.penulis || "Admin"}</span>
          </p>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-snug mt-2 mb-4">
            {berita.judul}
          </h1>

          <div
            className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6"
            dangerouslySetInnerHTML={{ __html: berita.artikel }}
          />
        </div>

        {/* Bagian Kanan - Rekomendasi */}
        <aside className="space-y-6 md:sticky md:top-10">
          <h2 className="font-semibold text-lg border-b pb-2">
            Rekomendasi Berita
          </h2>

          {rekomendasi.length > 0 ? (
            <ul className="space-y-6">
              {rekomendasi.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col sm:flex-row border-b border-gray-300 py-3"
                >
                  <img
                    src={
                      item.gambar1
                        ? `http://127.0.0.1:8000/storage/${item.gambar1}`
                        : "https://via.placeholder.com/80x80?text=No+Image"
                    }
                    alt={item.judul}
                    className="w-full sm:w-20 h-20 object-cover rounded-lg mb-2 sm:mb-0 sm:mr-3"
                  />
                  <div className="flex-1">
                    <Link
                      to={`/berita/${item.id}`}
                      className="font-medium text-sm text-black hover:text-[#AD2426] line-clamp-2"
                    >
                      {item.judul}
                    </Link>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(item.tanggal).toLocaleDateString("id-ID")}
                    </p>
                    <div className="mt-2 sm:mt-3">
                      <Link
                        to={`/berita/${item.id}`}
                        className="inline-block px-3 py-1 bg-[#AD2426] hover:bg-red-700 text-white text-xs rounded-md transition"
                      >
                        Baca Selengkapnya
                      </Link>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-500">Belum ada rekomendasi</p>
          )}
        </aside>
      </div>

      {/* Footer di luar grid */}
      <Footer />
    </>
  );
};

export default Berita;
