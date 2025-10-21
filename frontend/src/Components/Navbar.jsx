import { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import logo1 from "../assets/logo1.png";
import logo2 from "../assets/logo2.png";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  // Deteksi scroll untuk efek blur
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Trigger animasi fade-down saat load
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <nav
      className={`w-full fixed top-0 left-0 py-2 px-6 md:px-8 flex justify-between items-center font-space z-50
        transition-all duration-500 ease-out will-change-transform
        ${isVisible ? "opacity-100 translate-y-0 " : "opacity-0 -translate-y-5"}
        ${isScrolled ? "backdrop-blur-md bg-white/30  rounded-b-2xl py-4  " : "bg-transparent"}`}
    >
      {/* Logo kiri */}
      <div className="flex items-center gap-4">
        <img src={logo1} alt="Logo 1" className="h-10 lg:h-12 w-auto" />
        <div className="flex flex-col">
          <img src={logo2} alt="Logo 2" className="h-6 lg:h-8 w-auto" />
        </div>
      </div>

      {/* Tombol hamburger */}
      <button
        onClick={toggleMenu}
        className="md:hidden text-2xl text-gray-800 focus:outline-none"
      >
        {isOpen ? <FiX /> : <FiMenu />}
      </button>

      {/* Menu desktop */}
      <div className="hidden md:flex items-center gap-8 text-sm">
        <a href="#tentang" className="text-gray-800 hover:text-red-600">Tentang</a>
        <a href="#panduan" className="text-gray-800 hover:text-red-600">Panduan Perilaku</a>
        <a href="#berita" className="text-gray-800 hover:text-red-600">Berita</a>
        <a href="#statistic" className="text-gray-800 hover:text-red-600">Budaya Kerja OPD</a>
        <a href="#" className="text-gray-800 hover:text-red-600">Library</a>
        <a href="#" className="text-gray-800 hover:text-red-600">Bantuan</a>
        <Link to="/login" className="bg-[#AD2426] text-white px-4 py-2 rounded-lg hover:bg-red-800">
          Masuk
        </Link>
      </div>

      {/* Menu mobile */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-white shadow-lg rounded-b-2xl overflow-hidden transition-all duration-300 ease-in-out transform ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-4 p-6 text-sm text-gray-700">
          <a href="#" className=" hover:text-red-600">Tentang</a>
          <a href="#" className="hover:text-red-600">Panduan Perilaku</a>
          <a href="#" className="hover:text-red-600">Berita</a>
          <a href="#" className="hover:text-red-600">Budaya Kerja OPD</a>
          <a href="#" className="hover:text-red-600">Library</a>
          <a href="#" className="hover:text-red-600">Bantuan</a>
          <button className="bg-[#AD2426] text-white px-4 py-2 rounded-lg hover:bg-red-800">
            Masuk
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
