import React, { useEffect, useState } from "react";

const ValuesModal = ({ isOpen, onClose, data }) => {
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShowModal(true); // buka modal langsung
    } else {
      // kasih delay supaya animasi tutup bisa jalan
      const timeout = setTimeout(() => setShowModal(false), 300);
      return () => clearTimeout(timeout);
    }
  }, [isOpen]);

  if (!isOpen && !showModal) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 px-2 font-space">
      {/* Overlay Background */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ease-in-out
          ${isOpen ? "opacity-100" : "opacity-0"}`}
      ></div>

      {/* Modal Content */}
      <div
        className={`relative bg-white rounded-2xl shadow-lg max-w-5xl w-[95%] sm:w-full p-4 sm:p-6 
          transform transition-all duration-300 ease-in-out max-h-[90vh] overflow-y-auto
          ${isOpen ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-6 scale-95"}`}
      >
        {/* Tombol Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 text-gray-500 hover:text-gray-700 text-lg"
        >
          ✕
        </button>

        {/* Header */}
        <h2 className="text-xl sm:text-2xl font-bold text-[#AD2426] mb-2">
          {data.title}
        </h2>
        <p className="text-gray-700 text-sm sm:text-base mb-2">
          {data.description}
        </p>
        <p className="italic text-xs sm:text-sm text-gray-600 mb-6">
          Kata Kunci :{" "}
          <span className="font-semibold text-[#AD2426]">
            {data.modalContent?.keyword}
          </span>
        </p>

        {/* Tabel Konten */}
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 text-left text-xs sm:text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 sm:p-3 border border-gray-300 w-1/4 text-[#AD2426]">
                  Panduan Perilaku
                </th>
                <th className="p-2 sm:p-3 border border-gray-300 w-2/4 text-[#AD2426]">
                  Contoh Perilaku
                </th>
                <th className="p-2 sm:p-3 border border-gray-300 w-1/4 text-[#AD2426]">
                  Hal-Hal yang Perlu Dihindari
                </th>
              </tr>
            </thead>
            <tbody>
              {data.modalContent?.guidelines?.map((item, idx) => (
                <tr key={idx} className="align-top">
                  {/* Panduan Perilaku */}
                  <td className="p-2 sm:p-3 border border-gray-300 font-medium">
                    {idx + 1}. {item.title}
                  </td>

                  {/* Contoh Perilaku */}
                  <td className="p-2 sm:p-3 border border-gray-300">
                    <ul className="list-disc list-outside pl-5 space-y-1">
                      {item.behaviors?.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </td>

                  {/* Hal yang Perlu Dihindari */}
                  {idx === 0 && (
                    <td
                      className="p-2 sm:p-3 border border-gray-300"
                      rowSpan={data.modalContent.guidelines.length}
                    >
                      <ol className="list-decimal list-outside pl-5 space-y-1">
                        {data.modalContent.guidelines[0].avoid?.map((a, i) => (
                          <li key={i}>{a}</li>
                        ))}
                      </ol>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ValuesModal;
