import { useState, useEffect, useRef } from "react";
import axios from "axios";
import logo1 from "../assets/logo1.png";

const Top10OPD = () => {
  const [data, setData] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    // Fetch data dari API
    const fetchData = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/api/akumulasi-total-poin");
        const apiData = response.data;

        // Sort descending berdasarkan total_semua_bulan dan ambil top 10
        const top10 = apiData
          .sort((a, b) => b.total_semua_bulan - a.total_semua_bulan)
          .slice(0, 10);

        setData(top10);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.9 } // muncul saat 90% section terlihat
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#AD2426] pt-12 px-4 font-space text-white lg:rounded-t-[25px] rounded-tl-[25px]"
    >
      <h2 className="text-center text-lg md:text-2xl font-bold mb-12 leading-snug">
        Top 10 Tingkat Implementasi Budaya Kerja <br />
        Berakhlak Perangkat Daerah
      </h2>

      <div className="flex items-end justify-start lg:justify-center overflow-x-auto scrollbar-custom relative">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex-shrink-0 flex flex-col items-center min-w-[80px] md:min-w-[100px] transition duration-300 hover:-translate-y-4"
          >
            {/* Logo */}
            <img src={logo1} alt={item.opd} className="w-8 md:w-8 mb-4" />

            {/* Nama OPD */}
            <p className="text-center text-[10px] md:text-xs mb-2 leading-tight break-words max-w-[70px]">
              {item.opd}
            </p>

            {/* Bar animasi */}
            <div
              className="w-15 md:w-15 rounded-t-2xl bg-gradient-to-t from-[#AD2426] via-[#fff] to-[#fff] flex items-center justify-center transition-all duration-700 ease-out"
              style={{
                height: isVisible ? `${item.total_semua_bulan * 2.5}px` : "0px",
                opacity: isVisible ? 1 : 0,
              }}
            >
              {isVisible && (
                <span className="text-[#AD2426] font-bold text-[10px] md:text-sm">
                  {item.total_semua_bulan}%
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Top10OPD;
