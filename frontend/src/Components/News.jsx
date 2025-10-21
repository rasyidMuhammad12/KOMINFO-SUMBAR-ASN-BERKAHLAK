import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { HiArrowUp } from "react-icons/hi";

const News = () => {
  const [newsData, setNewsData] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/api/berita");

        const publishedNews = res.data.filter((item) => item.status_berita?.status_berita === "Publish");

        // urutkan berdasarkan tanggal DESC (pastikan field `tanggal` dari API formatnya konsisten)
        const sortedNews = publishedNews.sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));

        // ambil hanya 8 berita terbaru
        setNewsData(sortedNews.slice(0, 8));
      } catch (err) {
        console.error("❌ Gagal ambil berita:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  const filteredNews = selectedCategory === "All" ? newsData : newsData.filter((item) => item.category === selectedCategory);

  if (loading) {
    return (
      <section className="py-16 font-space">
        <div className="text-center text-gray-500">Loading berita...</div>
      </section>
    );
  }

  return (
    <section className="py-16 font-space" id="berita">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header + Dropdown */}
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-black">Berita / Publikasi</h2>

          {/* Lihat semua berita */}
          <Link to="/AllNews">
            <button className="cursor-pointer bg-[#AD2426] text-white text-sm rounded-lg px-4 py-2">Lihat selengkapnya</button>
          </Link>
        </div>

        {/* Grid Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
          {filteredNews.map((item) => (
            <div key={item.id} className=" overflow-hidden transition duration-300 hover:-translate-y-4  flex flex-col">
              {/* Gambar + Kategori */}
              <div className="relative">
                <div className="aspect-[1/1] w-full">
                  <img
                    src={item.gambar1 ? `http://127.0.0.1:8000/storage/${item.gambar1}` : "https://via.placeholder.com/400x533?text=No+Image"}
                    alt={item.judul}
                    className="w-full h-full object-cover p-2 rounded-2xl"
                  />

                  <div className="absolute bottom-2 left-2 rounded-b-lg lg:w-[330px] w-88 h-30 z-0 bg-gradient-to-t from-[#111111] to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Konten */}
              <div className="px-2 pb-6 flex flex-col flex-grow">
                <div className="flex justify-between items-center text-xs text-gray-500 mb-2">
                  <span>{item.tanggal}</span>
                  <span className="text-xs italic text-gray-500">{item.penulis}</span>
                </div>
                <h3 className="text-lg font-semibold text-black mb-2 line-clamp-2">{item.judul}</h3>

                <p className="text-xs text-justify text-gray-600 mb-4 line-clamp-3" dangerouslySetInnerHTML={{ __html: item.artikel }} />

                {/* Button Selengkapnya */}
                <div className="items-center mt-auto">
                  <Link to={`/berita/${item.id}`}>
                    <button className="px-4 py-2 bg-[#AD2426] flex gap-2 items-center text-white text-sm rounded-lg transition hover:bg-red-700 group">
                      Selengkapnya
                      <HiArrowUp className="text-md mt-[3px] rotate-45 transition-transform duration-300 group-hover:rotate-90 " />
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}

          {filteredNews.length === 0 && <div className="col-span-full text-center text-gray-500">Tidak ada berita ditemukan.</div>}
        </div>
      </div>
    </section>
  );
};

export default News;
