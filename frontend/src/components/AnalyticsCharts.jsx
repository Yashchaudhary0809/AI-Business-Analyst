import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { getAnalytics } from "../api/analyticsApi";

const PIE_COLORS = [
  "#2563EB",
  "#16A34A",
  "#7C3AED",
  "#EA580C",
  "#DC2626",
  "#0891B2",
];

function AnalyticsCharts() {
  const [analytics, setAnalytics] = useState({
    revenue_by_region: [],
    product_distribution: [],
    monthly_revenue: [],
  });

  const [currency, setCurrency] = useState("INR");
  const [loading, setLoading] = useState(true);

  const getSavedCurrency = () => {
    try {
      const storedSettings = localStorage.getItem("ai-bi-settings");

      if (storedSettings) {
        const parsedSettings = JSON.parse(storedSettings);
        return parsedSettings.currency || "INR";
      }
    } catch (error) {
      console.error("Settings Error:", error);
    }

    return "INR";
  };

  const getCurrencySymbol = (currencyCode) => {
    const symbols = {
      INR: "₹",
      USD: "$",
      EUR: "€",
      GBP: "£",
    };

    return symbols[currencyCode] || "₹";
  };

  const formatCurrency = (value) => {
    const symbol = getCurrencySymbol(currency);

    return `${symbol}${Number(value || 0).toLocaleString("en-IN")}`;
  };

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const data = await getAnalytics();
        setAnalytics(data);
      } catch (err) {
        console.error("Analytics Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  useEffect(() => {
    setCurrency(getSavedCurrency());

    const handleSettingsChange = () => {
      setCurrency(getSavedCurrency());
    };

    window.addEventListener(
      "settingsChanged",
      handleSettingsChange
    );

    return () => {
      window.removeEventListener(
        "settingsChanged",
        handleSettingsChange
      );
    };
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
        Loading analytics...
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

      {/* Revenue by Region */}
      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-base font-semibold text-gray-700 mb-4">
          Revenue by Region
        </h3>

        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={analytics.revenue_by_region}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="region" />

            <YAxis
              tickFormatter={(value) => {
                const symbol = getCurrencySymbol(currency);
                return `${symbol}${Number(value).toLocaleString("en-IN")}`;
              }}
            />

            <Tooltip
              formatter={(value) => [
                formatCurrency(value),
                "Revenue",
              ]}
            />

            <Bar
              dataKey="revenue"
              fill="#2563EB"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Product Distribution */}
      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-base font-semibold text-gray-700 mb-4">
          Product Distribution
        </h3>

        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={analytics.product_distribution}
              dataKey="revenue"
              nameKey="product"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label
            >
              {analytics.product_distribution.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={PIE_COLORS[index % PIE_COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip
              formatter={(value) => [
                formatCurrency(value),
                "Revenue",
              ]}
            />

            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Monthly Revenue */}
      <div className="bg-white rounded-xl shadow p-6 lg:col-span-2">
        <h3 className="text-base font-semibold text-gray-700 mb-4">
          Monthly Revenue Trend
        </h3>

        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={analytics.monthly_revenue}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis
              tickFormatter={(value) => {
                const symbol = getCurrencySymbol(currency);
                return `${symbol}${Number(value).toLocaleString("en-IN")}`;
              }}
            />

            <Tooltip
              formatter={(value) => [
                formatCurrency(value),
                "Revenue",
              ]}
            />

            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#16A34A"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}

export default AnalyticsCharts;