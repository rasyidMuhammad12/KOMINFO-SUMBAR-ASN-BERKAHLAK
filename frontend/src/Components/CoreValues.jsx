// src/sections/Values.jsx
import React, { useState } from "react";
import { values } from "../data/Valuesdata"; // ambil data dari valuesData.jsx
import ValueModal from "./ValueModal"; // modal reusable

const Values = () => {
  const [selectedValue, setSelectedValue] = useState(null);

  return (
    <section className="pb-20  font-space" id="panduan">
      <div className="max-w-6xl mx-auto px-6 text-center mb-12">
        <h2 className="text-center text-lg md:text-5xl font-semibold leading-snug">
          Panduan Perilaku
        </h2>
        <p className="text-sm text-gray-600">7 Core Values ASN Berakhlak</p>
      </div>

      {/* Baris pertama (3 card ditengah) */}
      <div className="grid grid-cols-1 md:grid-cols-4  gap-6 max-w-6xl mx-auto animate-fade-up">
        {values.slice(0, 4).map((item, index) => (
          <div
            key={item.id}
            className="bg-gradient-to-t from-[#fff] to-transparent hover:bg-red-400/20 border-1 border-[#fff] rounded-2xl p-6 transition duration-300 hover:-translate-y-2 flex flex-col justify-between h-full"
          >
            <div>
              <div className="bg-[#AD2426] p-2 inline-block rounded-md mb-3">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold text-black mb-1">
                {`${String(index + 1).padStart(2, "0")}. ${item.title}`}
              </h3>
              <p className="text-sm text-gray-600">{item.description}</p>
            </div>
            <button
              className="mt-6 px-4 py-2 bg-[#AD2426] text-sm text-white rounded-lg"
              onClick={() => setSelectedValue(item)}
            >
              Panduan Perilaku
            </button>
          </div>
        ))}
      </div>

      {/* Baris kedua (4 card penuh) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto mt-6 animate-fade-up">
        {values.slice(4).map((item, index) => (
          <div
            key={item.id}
            className="bg-gradient-to-t from-[#fff] to-transparent hover:bg-red-400/20 rounded-2xl border-1 border-[#fff] p-6 transition duration-300 hover:-translate-y-2 flex flex-col justify-between h-full"
          >
            <div>
              <div className="bg-[#AD2426] p-2 inline-block rounded-md mb-3">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold text-black mb-1">
                {`${String(index + 4).padStart(2, "0")}. ${item.title}`}
              </h3>
              <p className="text-sm text-gray-600">{item.description}</p>
            </div>
            <button
              className="mt-16 px-4 py-2 bg-[#AD2426] text-sm text-white rounded-lg"
              onClick={() => setSelectedValue(item)}
            >
              Panduan Perilaku
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedValue && (
        <ValueModal
          isOpen={!!selectedValue}
          onClose={() => setSelectedValue(null)}
          data={selectedValue}
        />
      )}
    </section>
  );
};

export default Values;
