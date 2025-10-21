import React from "react";
import { LuHandHeart } from "react-icons/lu";

const About = () => {
  return (
    <section
      id="tentang"
      className="w-full bg-white mb-16 rounded-b-3xl font-space"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 py-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Section */}
        <div className="text-center md:text-left">
          <div className="inline-flex items-center gap-2 text-[#AD2426] bg-red-200/30 px-4 py-2 rounded-full mb-4">
            <LuHandHeart className="mt-1" />
            <p className="text-xs sm:text-sm font-medium">Budaya Kerja Berakhlak</p>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
            Mengenal lebih{" "}
            <span className="text-[#AD2426]">dekat</span>
          </h2>
        </div>

        {/* Right Section */}
        <div>
          <p className="text-gray-700 leading-relaxed text-justify text-sm sm:text-base">
            Lahirnya core values BerAKHLAK disebabkan oleh adanya perbedaan
            penerjemahan terhadap nilai-nilai dasar serta kode etik dan kode
            perilaku ASN yang tertuang pada Undang-Undang Nomor 5 Tahun 2014
            tentang Aparatur Sipil Negara. Oleh karena itu, Kementerian
            Pendayagunaan Aparatur Negara dan Reformasi Birokrasi RI menetapkan
            core values baru untuk menciptakan persepsi yang sama atas
            nilai-nilai dasar ASN. Core values BerAKHLAK juga merupakan
            penggabungan dan pengerucutan nilai-nilai ASN yang ada di berbagai
            Instansi Pemerintah di Indonesia.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
