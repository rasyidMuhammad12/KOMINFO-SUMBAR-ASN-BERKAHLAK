import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ilustrasi404 from "../assets/404.svg"; // pastikan kamu punya ilustrasi SVG/PNG

export default function NotFound() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setIsVisible(true);
    }, 100); // delay kecil biar animasi smooth
  }, []);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 font-space px-4">
        <div className="absolute inset-0 z-0 pointer-events-none">
        <svg width="100%" height="100%">
          <defs>
            <pattern
              id="dashedPattern"
              width="34"
              height="44"
              patternUnits="userSpaceOnUse"
            >
              {/* Horizontal dashed */}
              <path
                d="M 0 0 L 34 0"
                stroke="#80808055"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
              {/* Vertical dashed */}
              <path
                d="M 0 0 L 0 44"
                stroke="#80808055"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dashedPattern)" />
        </svg>
      </div>
      <div
        className={`flex flex-col items-center text-center transition-all duration-1000 ease-out ${
          isVisible
            ? "opacity-100 translate-y-0 blur-0"
            : "opacity-0 translate-y-6 blur-md"
        }`}
      >
        {/* Ilustrasi */}
        <img
          src={ilustrasi404}
          alt="Halaman Tidak Ditemukan"
          className="w-64 md:w-96 mb-6"
        />

        {/* Judul */}
        <h1 className="text-6xl md:text-8xl font-bold text-[#AD2426]">404</h1>
        <p className="mt-4 text-lg md:text-xl text-gray-600">
          Halaman yang Anda cari tidak ditemukan.
        </p>

        {/* Tombol kembali */}
        <Link
          to="/"
          className="mt-8 bg-[#AD2426] text-white px-6 py-3 rounded-lg shadow-lg hover:bg-red-800 transition-all duration-300"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
