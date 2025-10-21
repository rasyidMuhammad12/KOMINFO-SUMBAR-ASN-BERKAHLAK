import { useEffect, useState } from "react";
import image1 from "../assets/image1.png"; // Gubernur
import image2 from "../assets/image2.png"; // Wakil Gubernur

const Heroes = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative font-space flex flex-col pt-30 lg:pt-37 overflow-hidden">
      {/* Pattern Background Dashed Stroke */}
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
        className={`relative z-10 transition-all duration-1000 ease-out will-change-transform
          ${isVisible ? "opacity-100 blur-0 translate-y-0" : "opacity-0 blur-lg translate-y-8"}`}
      >
        {/* Konten teks */}
        <div className=" sm:mb-4">
         
          <h1 className="text-5xl  lg:text-center mx-4  font-medium md:text-7xl lg:mt-1 mt-3 font-semibold lg:font-medium">
            Aplikasi Berakhlak <br /> Provinsi Sumatera Barat
          </h1>
          <p className="text-gray-600 mt-6 lg:mt-4 mx-3 lg:text-center text-md md:text-base px-2">
            Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif
          </p>
        </div>

        {/* Nama + jabatan di layar besar */}
        <div className="hidden sm:block absolute z-20 left-68 bottom-55 text-xs lg:text-base">
          <p className="font-bold">H. Mahyeldi,S.P</p>
          <p>Gubernur Sumatera Barat</p>
        </div>
        <div className="hidden sm:block absolute z-20 right-50 bottom-40">
          <p className="font-bold">Vasko Ruseimy, S.T</p>
          <p>Wakil Gubernur Sumatera Barat</p>
        </div>

        {/* Foto untuk layar besar */}
        <div className="hidden sm:flex relative justify-center items-end mt-1">
          <div className="relative z-10 -mr-20">
            <img src={image1} alt="Gubernur" className="w-50 md:w-80" />
          </div>
          <div className="relative z-0">
            <img src={image2} alt="Wakil Gubernur" className="w-50 md:w-76" />
          </div>
        </div>

        {/* Foto untuk layar kecil */}
        <div className="sm:hidden flex flex-row justify-center items-end mt-15 -ml-12">
          {/* Gubernur */}
          <div className="flex flex-col items-center">
            <p className="font-bold text-xs mt-1">H. Mahyeldi,S.P</p>
            <p className="text-[10px]">Gubernur Sumatera Barat</p>
            <img
              src={image1}
              alt="Gubernur"
              className="w-90 relative z-10 -mr-16 mt-4"
            />
          </div>
          {/* Wakil Gubernur */}
          <div className="flex flex-col items-center">
            <p className="font-bold text-xs mt-1">Vasko Ruseimy, S.T</p>
            <p className="text-[10px]">Wakil Gubernur Sumatera Barat</p>
            <img
              src={image2}
              alt="Wakil Gubernur"
              className="w-70 relative z-0 mt-4"
            />
          </div>
        </div>
      </div>

      {/* Blur bawah */}
      <div
        className="absolute bottom-0 left-0 w-full h-20 pointer-events-none z-20"
        style={{
          backdropFilter: "blur(50px)",
          WebkitBackdropFilter: "blur(100px)",
          maskImage:
            "linear-gradient(to top, rgba(0,0,0,1), rgba(0,0,0,0))",
          WebkitMaskImage:
            "linear-gradient(to top, rgba(0,0,0,1), rgba(0,0,0,0))",
        }}
      />
      <div className="absolute bottom-10 left-0 w-full h-80 z-0 bg-gradient-to-t from-[#f0f0f0] to-transparent pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-40 z-0 bg-gradient-to-b from-[#f0f0f0] to-transparent pointer-events-none" />
    </section>
  );
};

export default Heroes;
