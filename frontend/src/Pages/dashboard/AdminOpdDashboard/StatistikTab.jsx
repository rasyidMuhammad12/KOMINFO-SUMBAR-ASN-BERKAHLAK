import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Area,
} from "recharts";
import axiosClient from "../../../Service/axiosClient";

const StatistikTab = () => {
  const [statistik, setStatistik] = useState([]);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString());
  const [selectedMonth, setSelectedMonth] = useState(""); 
  const [loading, setLoading] = useState(true);

  // ✅ ambil langsung id_user dari localStorage
  const id_user = localStorage.getItem("id_user");

  const monthNames = [
    "Jan","Feb","Mar","Apr","Mei","Jun",
    "Jul","Agu","Sep","Okt","Nov","Des"
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await axiosClient.get("/akumulasi-total-poin");
        const allData = res.data;

        const myData = allData.find((item) => item.id_user === id_user);

        if (myData) {
          const formatted = myData.per_bulan
            .filter((b) => b.bulan)
            .map((b) => {
              const [year, month] = b.bulan.split("-");
              return {
                tahun: year,
                bulan: monthNames[parseInt(month) - 1],
                total: parseInt(b.total_poin),
              };
            });

          setStatistik(formatted);
        } else {
          setStatistik([]);
        }
      } catch (err) {
        console.error("❌ Gagal ambil statistik:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id_user) fetchData();
  }, [id_user]);

  // filter berdasarkan tahun & bulan
  const filteredData = statistik.filter(
    (item) =>
      item.tahun === selectedYear &&
      (selectedMonth
        ? item.bulan === monthNames[parseInt(selectedMonth) - 1]
        : true)
  );

  const years = [...new Set(statistik.map((d) => d.tahun))];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-700">
          Statistik Poin
        </h2>
        <div className="flex gap-2">
          {/* 📌 Dropdown tahun */}
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="border rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-[#AD2426]"
          >
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>

          {/* 📌 Dropdown bulan */}
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="border rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-[#AD2426]"
          >
            <option value="">Semua Bulan</option>
            {monthNames.map((m, i) => (
              <option key={i} value={i + 1}>
                {m}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : filteredData.length === 0 ? (
        <p className="text-gray-500 italic">Belum ada poin</p>
      ) : (
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={filteredData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="bulan" />
            <YAxis domain={[0, "auto"]} />
            <Tooltip
              contentStyle={{ borderRadius: "8px", border: "none" }}
              labelStyle={{ fontWeight: "bold", color: "#374151" }}
            />
            <Area
              type="monotone"
              dataKey="total"
              stroke="none"
              fill="url(#colorUv)"
            />
            <defs>
              <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#AD2426" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#AD2426" stopOpacity={0} />
              </linearGradient>
            </defs>
            <Line
              type="monotone"
              dataKey="total"
              stroke="#AD2426"
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

export default StatistikTab;
