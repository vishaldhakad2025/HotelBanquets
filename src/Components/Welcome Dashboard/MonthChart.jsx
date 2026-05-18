import React, { useEffect, useState } from "react";
import axios from "axios";
import "./monthchart.css"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const API_CONFIG = {
  baseUrl: "https://hotel-banquet.nearprop.com",
};

const COLORS = ["#0088FE", "#FF8042"];

export default function MonthChart() {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
         const token = localStorage.getItem("token");
        const headers = {
           Authorization: `Bearer ${token}`,
        }; // No token needed based on previous testing

        // Fetch hotels
        const hotelRes = await axios.get(`${API_CONFIG.baseUrl}/api/hotels/owner`, { headers });
        const hotels = hotelRes.data.data.hotels || [];

        // Fetch banquets (assuming structure: data.banquetHalls)
        const banquetRes = await axios.get(`${API_CONFIG.baseUrl}/api/banquet-halls/owner`, { headers });
        const banquets = banquetRes.data.data.banquetHalls || []; // Adjust if structure differs

        // Generate all months for 2025 (or adjust year based on data)
        const currentYear = 2025; // Based on provided hotel data
        const months = Array.from({ length: 12 }, (_, i) => ({
          month: `${currentYear}-${String(i + 1).padStart(2, "0")}`,
          hotels: 0,
          banquets: 0,
        }));

        // Helper to get year-month key (e.g., "2025-08")
        const getMonthKey = (dateStr) => {
          const date = new Date(dateStr);
          return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
        };

        // Count hotels per month
        const monthlyCounts = {};
        hotels.forEach((hotel) => {
          const month = getMonthKey(hotel.createdAt);
          if (!monthlyCounts[month]) {
            monthlyCounts[month] = { hotels: 0, banquets: 0 };
          }
          monthlyCounts[month].hotels += 1;
        });

        // Count banquets per month
        banquets.forEach((banquet) => {
          const month = getMonthKey(banquet.createdAt); // Assuming banquets have "createdAt"
          if (!monthlyCounts[month]) {
            monthlyCounts[month] = { hotels: 0, banquets: 0 };
          }
          monthlyCounts[month].banquets += 1;
        });

        // Merge API data with all months, setting 0 for empty months
        const formattedData = months.map((monthObj) => ({
          month: monthObj.month,
          hotels: monthlyCounts[monthObj.month]?.hotels || 0,
          banquets: monthlyCounts[monthObj.month]?.banquets || 0,
        }));

        console.log("Monthly Chart Data:", formattedData);
        setChartData(formattedData);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError(err.message || "Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>Loading chart...</p>;
  if (!chartData || chartData.length === 0) return <p> No data available </p>;

  return (
    <>
      <div>
          <h2 className='content-title-month'> 🗓️ Monthly Data: 🏨 Hotels & 🏛️ Banquets </h2>
      </div>
      <div className="monthdata" style={{ width: "100%", height: "400px" }}>
        <ResponsiveContainer>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="hotels" fill={COLORS[0]} name="Hotels" barSize={20} />
            <Bar dataKey="banquets" fill={COLORS[1]} name="Banquets" barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>

  );
}