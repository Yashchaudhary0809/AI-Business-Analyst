import { useEffect, useState } from "react";
import {
  DollarSign,
  Package,
  Database,
  Award,
  MapPin,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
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

  const [loading, setLoading] = useState(true);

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

  const cards = [
    {
      title: "Total Revenue",
      value: `₹${summary.total_revenue}`,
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
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Right Section */}
      <div className="flex-1 flex flex-col">

        {/* Navbar */}
        <Navbar />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-8">

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6">

            {loading ? (
              <div className="col-span-5 bg-white rounded-2xl p-8 shadow text-center text-gray-500">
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

          {/* Analytics Section */}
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

        </main>
      </div>
    </div>
  );
}

export default Dashboard;