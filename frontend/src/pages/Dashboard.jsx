import { useEffect, useState } from "react";
import {
  DollarSign,
  Package,
  Database,
  Award,
  MapPin,
} from "lucide-react";

import DashboardCard from "../components/DashboardCard";
import AnalyticsCharts from "../components/AnalyticsCharts";
import { getDashboardSummary } from "../api/dashboardApi";

function Dashboard() {
  const [summary, setSummary] = useState({
    total_revenue: 0,
    total_quantity: 0,
    total_records: 0,
    top_product: "-",
    top_region: "-",
  });

  const [currency, setCurrency] = useState("INR");
  const [loading, setLoading] = useState(true);

  // Get currency from saved settings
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

  // Currency symbol
  const getCurrencySymbol = (currencyCode) => {
    const symbols = {
      INR: "₹",
      USD: "$",
      EUR: "€",
      GBP: "£",
    };

    return symbols[currencyCode] || "₹";
  };

  // Format currency
  const formatCurrency = (value) => {
    const symbol = getCurrencySymbol(currency);

    return `${symbol}${Number(value || 0).toLocaleString("en-IN")}`;
  };

  // Fetch dashboard data
  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const data = await getDashboardSummary();
        setSummary(data);
      } catch (error) {
        console.error("Dashboard Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, []);

  // Load currency + listen for Settings changes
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

  const cards = [
    {
      title: "Total Revenue",
      value: formatCurrency(summary.total_revenue),
      icon: DollarSign,
      color: "#2563EB",
    },
    {
      title: "Total Quantity",
      value: summary.total_quantity,
      icon: Package,
      color: "#16A34A",
    },
    {
      title: "Total Records",
      value: summary.total_records,
      icon: Database,
      color: "#7C3AED",
    },
    {
      title: "Top Product",
      value: summary.top_product,
      icon: Award,
      color: "#EA580C",
    },
    {
      title: "Top Region",
      value: summary.top_region,
      icon: MapPin,
      color: "#DC2626",
    },
  ];

  return (
    <div>
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6">
        {loading ? (
          <div className="xl:col-span-5 bg-white rounded-2xl p-8 shadow text-center text-gray-500">
            Loading Dashboard...
          </div>
        ) : (
          cards.map((card) => (
            <DashboardCard
              key={card.title}
              title={card.title}
              value={card.value}
              icon={card.icon}
              color={card.color}
            />
          ))
        )}
      </div>

      {/* Analytics */}
      <section className="mt-10">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Business Analytics
          </h2>

          <p className="text-gray-500 mt-1">
            Real-time revenue insights and business performance.
          </p>
        </div>

        <AnalyticsCharts />
      </section>
    </div>
  );
}

export default Dashboard;