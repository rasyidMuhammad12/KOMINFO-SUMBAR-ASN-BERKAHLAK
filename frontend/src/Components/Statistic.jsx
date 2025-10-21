// src/sections/Statistic.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { HiArrowSmRight, HiArrowSmLeft } from "react-icons/hi";
import { Listbox } from "@headlessui/react";
import { ChevronUpDownIcon } from "@heroicons/react/20/solid";

const months = [
  { value: "", label: "Semua Bulan" },
  { value: "01", label: "Januari" },
  { value: "02", label: "Februari" },
  { value: "03", label: "Maret" },
  { value: "04", label: "April" },
  { value: "05", label: "Mei" },
  { value: "06", label: "Juni" },
  { value: "07", label: "Juli" },
  { value: "08", label: "Agustus" },
  { value: "09", label: "September" },
  { value: "10", label: "Oktober" },
  { value: "11", label: "November" },
  { value: "12", label: "Desember" },
];

const ITEMS_PER_PAGE = 10;

const Statistic = () => {
  const [year, setYear] = useState("2025");
  const [month, setMonth] = useState("");
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/api/akumulasi-total-poin");
        const apiData = res.data;

        const formatted = apiData.map((item) => {
          let value = 0;
          if (month === "") {
            value = item.total_semua_bulan || 0;
          } else {
            const bulanData = item.per_bulan.find(
              (b) => b.bulan === `${year}-${month}`
            );
            value = bulanData ? Number(bulanData.total_poin) : 0;
            if (value > 100) value = 100;
          }
          return { name: item.opd, value };
        });

        formatted.sort((a, b) => b.value - a.value);
        setData(formatted);
        setPage(1);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [year, month]);

  const filteredData = data.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const paginatedData = filteredData.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto mb-12 font-space" id="statistic">
      {/* Header & Filters */}
      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 mb-6">
        <h2 className="text-xl md:text-2xl font-semibold text-gray-800">
          Budaya Kerja OPD
        </h2>

        <div className="flex flex-col sm:flex-row gap-2 sm:items-center w-full lg:w-auto">
          {/* Search Input */}
          <input
            type="text"
            placeholder="Cari OPD..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(1);
            }}
            className="px-3 py-2 border rounded-lg text-sm w-full sm:w-48"
          />

          {/* Dropdown Tahun */}
          <Listbox value={year} onChange={setYear}>
            <div className="relative w-full sm:w-36">
              <Listbox.Button className="w-full flex justify-between items-center px-4 py-2 text-sm bg-white border border-gray-300 rounded-lg">
                {year}
                <ChevronUpDownIcon className="w-4 h-4 text-gray-500" />
              </Listbox.Button>
              <Listbox.Options className="absolute mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                {["2025", "2024", "2023"].map((y) => (
                  <Listbox.Option
                    key={y}
                    value={y}
                    className={({ active }) =>
                      `px-4 py-2 cursor-pointer ${
                        active ? "bg-[#AD2426] text-white" : "text-gray-700"
                      }`
                    }
                  >
                    {y}
                  </Listbox.Option>
                ))}
              </Listbox.Options>
            </div>
          </Listbox>

          {/* Dropdown Bulan */}
          <Listbox value={month} onChange={setMonth}>
            <div className="relative w-full sm:w-48">
              <Listbox.Button className="w-full flex justify-between items-center px-4 py-2 text-sm bg-white border border-gray-300 rounded-lg">
                {months.find((m) => m.value === month)?.label || "Pilih Bulan"}
                <ChevronUpDownIcon className="w-4 h-4 text-gray-500" />
              </Listbox.Button>
              <Listbox.Options className="absolute mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto z-10">
                {months.map((m) => (
                  <Listbox.Option
                    key={m.value}
                    value={m.value}
                    className={({ active }) =>
                      `px-4 py-2 cursor-pointer ${
                        active ? "bg-[#AD2426] text-white" : "text-gray-700"
                      }`
                    }
                  >
                    {m.label}
                  </Listbox.Option>
                ))}
              </Listbox.Options>
            </div>
          </Listbox>
        </div>
      </div>

      {/* Chart Container */}
      <div className="w-full overflow-x-auto">
        <div className="min-w-[500px] md:min-w-full" style={{ height: 550 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              layout="vertical"
              data={paginatedData}
              margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
              barCategoryGap="25%"
            >
              <CartesianGrid horizontal={false} stroke="#cececeff" />
              <XAxis
                type="number"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#9CA3AF", fontSize: 12 }}
              />
              <YAxis
                type="category"
                dataKey="name"
                width={200}
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: "#374151",
                  fontSize: 12,
                  fontWeight: 500,
                }}
              />
              <Tooltip
                cursor={{ fill: "rgba(0,0,0,0.04)" }}
                contentStyle={{
                  borderRadius: "8px",
                  border: "1px solid #E5E7EB",
                  backgroundColor: "#ffffff",
                  fontSize: "12px",
                }}
              />
              <defs>
                <linearGradient id="barClean" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#AD2426" />
                  <stop offset="100%" stopColor="#e4080cff" />
                </linearGradient>
              </defs>
              <Bar
                dataKey="value"
                fill="url(#barClean)"
                radius={[0, 6, 6, 0]}
                barSize={24}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-center mt-6">
        <div className="flex items-center bg-white rounded-full overflow-hidden shadow-sm p-1">
          <button
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
            className={`w-9 h-9 flex items-center justify-center rounded-full transition
              ${page === 1 ? "text-gray-400 cursor-not-allowed" : "bg-gray-200 hover:bg-gray-300"}`}
          >
            <HiArrowSmLeft />
          </button>

          <span className="px-4 text-sm font-medium text-gray-700">
            {page} dari {totalPages}
          </span>

          <button
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            disabled={page === totalPages}
            className={`w-9 h-9 flex items-center justify-center rounded-full transition
              ${page === totalPages
                ? "text-gray-400 cursor-not-allowed"
                : "bg-[#AD2426] text-white hover:bg-gray-800"}`}
          >
            <HiArrowSmRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Statistic;
