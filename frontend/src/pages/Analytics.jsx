import { useEffect, useMemo, useState } from "react";
import {
  Filter,
  TrendingUp,
  TrendingDown,
  BarChart3,
} from "lucide-react";

import AnalyticsCharts from "../components/AnalyticsCharts";
import { getAnalytics } from "../api/analyticsApi";

function Analytics() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState("All");

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const data = await getAnalytics();
        setAnalytics(data);
      } catch (error) {
        console.error("Analytics Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  const regions = analytics?.revenue_by_region || [];
  const products = analytics?.product_distribution || [];
  const monthlyRevenue = analytics?.monthly_revenue || [];

  const regionNames = regions.map((item) => item.region);
  const productNames = products.map((item) => item.product);

  const filteredRegions = useMemo(() => {
    if (selectedRegion === "All") return regions;

    return regions.filter(
      (item) => item.region === selectedRegion
    );
  }, [regions, selectedRegion]);

  const filteredProducts = useMemo(() => {
    if (selectedProduct === "All") return products;

    return products.filter(
      (item) => item.product === selectedProduct
    );
  }, [products, selectedProduct]);

  const highestRegion = regions.length
    ? regions.reduce((a, b) =>
        Number(a.revenue) > Number(b.revenue) ? a : b
      )
    : null;

  const lowestRegion = regions.length
    ? regions.reduce((a, b) =>
        Number(a.revenue) < Number(b.revenue) ? a : b
      )
    : null;

  const highestProduct = products.length
    ? products.reduce((a, b) =>
        Number(a.revenue) > Number(b.revenue) ? a : b
      )
    : null;

  const totalRevenue = regions.reduce(
    (sum, item) => sum + Number(item.revenue || 0),
    0
  );

  const averageMonthlyRevenue =
    monthlyRevenue.length > 0
      ? totalRevenue / monthlyRevenue.length
      : 0;

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-blue-100 flex items-center justify-center">
            <BarChart3 className="text-blue-600" size={24} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Analytics
            </h1>

            <p className="text-gray-500 mt-1">
              Explore patterns, trends and performance across your
              sales data.
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Filter size={18} className="text-gray-600" />

          <h2 className="font-semibold text-gray-800">
            Analytics Filters
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Region */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Region
            </label>

            <select
              value={selectedRegion}
              onChange={(event) =>
                setSelectedRegion(event.target.value)
              }
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="All">All Regions</option>

              {regionNames.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </div>

          {/* Product */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Product
            </label>

            <select
              value={selectedProduct}
              onChange={(event) =>
                setSelectedProduct(event.target.value)
              }
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="All">All Products</option>

              {productNames.map((product) => (
                <option key={product} value={product}>
                  {product}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="bg-white rounded-2xl shadow-sm p-10 text-center text-gray-500">
          Loading analytics...
        </div>
      ) : (
        <>
          {/* Main Charts */}
          <section className="mb-8">
            <div className="mb-5">
              <h2 className="text-xl font-semibold text-gray-800">
                Revenue Analysis
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Understand how revenue is distributed across
                regions, products and time.
              </p>
            </div>

            <AnalyticsCharts />
          </section>

          {/* Insights */}
          <section className="mb-8">
            <div className="mb-5">
              <h2 className="text-xl font-semibold text-gray-800">
                Performance Insights
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Automatically calculated observations from the
                current dataset.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Top Region */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                    <TrendingUp
                      size={20}
                      className="text-green-600"
                    />
                  </div>

                  <h3 className="font-semibold text-gray-800">
                    Leading Region
                  </h3>
                </div>

                <p className="text-2xl font-bold text-gray-800 mt-5">
                  {highestRegion?.region || "-"}
                </p>

                <p className="text-sm text-gray-500 mt-1">
                  ₹
                  {Number(
                    highestRegion?.revenue || 0
                  ).toLocaleString("en-IN")}{" "}
                  revenue
                </p>
              </div>

              {/* Lowest Region */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                    <TrendingDown
                      size={20}
                      className="text-red-600"
                    />
                  </div>

                  <h3 className="font-semibold text-gray-800">
                    Lowest Region
                  </h3>
                </div>

                <p className="text-2xl font-bold text-gray-800 mt-5">
                  {lowestRegion?.region || "-"}
                </p>

                <p className="text-sm text-gray-500 mt-1">
                  ₹
                  {Number(
                    lowestRegion?.revenue || 0
                  ).toLocaleString("en-IN")}{" "}
                  revenue
                </p>
              </div>

              {/* Top Product */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                    <BarChart3
                      size={20}
                      className="text-blue-600"
                    />
                  </div>

                  <h3 className="font-semibold text-gray-800">
                    Top Product
                  </h3>
                </div>

                <p className="text-2xl font-bold text-gray-800 mt-5">
                  {highestProduct?.product || "-"}
                </p>

                <p className="text-sm text-gray-500 mt-1">
                  ₹
                  {Number(
                    highestProduct?.revenue || 0
                  ).toLocaleString("en-IN")}{" "}
                  revenue
                </p>
              </div>
            </div>
          </section>

          {/* Revenue Table */}
          <section className="mb-8">
            <div className="mb-5">
              <h2 className="text-xl font-semibold text-gray-800">
                Regional Revenue Breakdown
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Detailed revenue contribution by region.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full table-fixed text-sm">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="text-left px-6 py-4 font-semibold text-gray-600">
                        Region
                      </th>

                      <th className="text-right px-6 py-4 font-semibold text-gray-600">
                        Revenue
                      </th>

                      <th className="text-right px-6 py-4 font-semibold text-gray-600">
                        Contribution
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredRegions.map((item) => {
                      const revenue = Number(item.revenue || 0);

                      const percentage =
                        totalRevenue > 0
                          ? (revenue / totalRevenue) * 100
                          : 0;

                      return (
                        <tr
                          key={item.region}
                          className="border-b last:border-0 hover:bg-gray-50"
                        >
                          <td className="px-6 py-4 font-medium text-gray-800">
                            {item.region}
                          </td>

                          <td className="px-6 py-4 text-right text-gray-700">
                            ₹
                            {revenue.toLocaleString(
                              "en-IN"
                            )}
                          </td>

                          <td className="px-6 py-4 text-right text-gray-700">
                            {percentage.toFixed(1)}%
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Product Table */}
          <section>
            <div className="mb-5">
              <h2 className="text-xl font-semibold text-gray-800">
                Product Revenue Breakdown
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Compare revenue generated by individual products.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full table-fixed text-sm">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="text-left px-6 py-4 font-semibold text-gray-600">
                        Product
                      </th>

                      <th className="text-right px-6 py-4 font-semibold text-gray-600">
                        Revenue
                      </th>

                      <th className="text-right px-6 py-4 font-semibold text-gray-600">
                        Share
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredProducts.map((item) => {
                      const revenue = Number(item.revenue || 0);

                      const percentage =
                        totalRevenue > 0
                          ? (revenue / totalRevenue) * 100
                          : 0;

                      return (
                        <tr
                          key={item.product}
                          className="border-b last:border-0 hover:bg-gray-50"
                        >
                          <td className="px-6 py-4 font-medium text-gray-800">
                            {item.product}
                          </td>

                          <td className="px-6 py-4 text-right text-gray-700">
                            ₹
                            {revenue.toLocaleString(
                              "en-IN"
                            )}
                          </td>

                          <td className="px-6 py-4 text-right text-gray-700">
                            {percentage.toFixed(1)}%
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}

export default Analytics;