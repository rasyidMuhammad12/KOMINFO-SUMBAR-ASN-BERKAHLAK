// src/components/Footer.jsx
import React from "react";
import logo1 from "../assets/logo1.png";
import logo2 from "../assets/logo2.png";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#AD2426] text-white rounded-3xl mt-10 font-space mb-5 mx-5">
      <div className="mx-auto pl-7 grid grid-cols-1 md:grid-cols-2 gap-8 relative">
        {/* Kiri - Info */}
        <div>
          <h2 className="text-3xl md:text-3xl lg:text-5xl font-semibold pt-10 mb-10">
            Aplikasi Berakhlak
            <br />
            Sumatera Barat
          </h2>

          <p className="mt-3 text-xs lg:text-sm leading-relaxed max-w-md">
            Mari wujudkan ASN Berakhlak yang profesional, melayani dengan
            sepenuh hati, dan membangun bangsa dengan integritas.
          </p>

          <div className="mt-10 space-y-2 text-xs lg:text-sm">
            <p className="flex items-center gap-2">
              <FaPhoneAlt /> +62 812-3456-7890
            </p>
            <p className="flex items-center gap-2">
              <FaEnvelope /> support@asn.go.id
            </p>
          </div>
        </div>

        {/* Logo di pojok kanan atas */}
        <div className="absolute bottom-0 right-5 flex gap-x-4 bg-white py-3 px-4 rounded-xl shadow-md">
          {logo1 && <img src={logo1} alt="logo1" className="w-7 h-8" />}
          {logo2 && <img src={logo2} alt="logo2" className="w-18 h-7" />}
        </div>
      </div>

      {/* Garis & Copyright */}
      <div className="border-t border-white/30 mt-6 py-4 flex flex-col md:flex-row justify-between items-center text-xs px-6">
        <p>© {new Date().getFullYear()} ASN BerAKHLAK. Semua Hak Dilindungi.</p>
        <p>Sumatra Barat. Bangga Melayani Bangsa.</p>
      </div>
    </footer>
  );
};

export default Footer;
