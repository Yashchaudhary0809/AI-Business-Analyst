import { useState } from "react";
import {
  FileSpreadsheet,
  FileText,
  Download,
} from "lucide-react";

import {
  downloadExcelReport,
  downloadPDFReport,
} from "../api/reportsApi";

function Reports() {
  const [downloadingExcel, setDownloadingExcel] =
    useState(false);

  const [downloadingPDF, setDownloadingPDF] =
    useState(false);

  const [error, setError] = useState("");

  const handleExcelDownload = async () => {
    try {
      setDownloadingExcel(true);
      setError("");

      await downloadExcelReport();
    } catch (error) {
      console.error("Excel export error:", error);

      setError(
        "Unable to generate the Excel report. Please try again."
      );
    } finally {
      setDownloadingExcel(false);
    }
  };

  const handlePDFDownload = async () => {
    try {
      setDownloadingPDF(true);
      setError("");

      await downloadPDFReport();
    } catch (error) {
      console.error("PDF export error:", error);

      setError(
        "Unable to generate the PDF report. Please try again."
      );
    } finally {
      setDownloadingPDF(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Reports
        </h1>

        <p className="text-gray-500 mt-1">
          Export your business analytics and sales data.
        </p>
      </div>

      {/* Report Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Excel */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-start gap-4">

            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center shrink-0">
              <FileSpreadsheet
                className="text-green-600"
                size={25}
              />
            </div>

            <div className="flex-1">
              <h2 className="text-lg font-semibold text-gray-800">
                Excel Analytics Report
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Export revenue, product, regional, monthly,
                and raw sales data.
              </p>

              <button
                onClick={handleExcelDownload}
                disabled={downloadingExcel}
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
              >
                <Download size={18} />

                {downloadingExcel
                  ? "Generating..."
                  : "Download Excel"}
              </button>
            </div>
          </div>
        </div>

        {/* PDF */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-start gap-4">

            <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center shrink-0">
              <FileText
                className="text-red-600"
                size={25}
              />
            </div>

            <div className="flex-1">
              <h2 className="text-lg font-semibold text-gray-800">
                PDF Dashboard Report
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Export an executive summary of your dashboard
                and business performance.
              </p>

              <button
                onClick={handlePDFDownload}
                disabled={downloadingPDF}
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
              >
                <Download size={18} />

                {downloadingPDF
                  ? "Generating..."
                  : "Download PDF"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mt-6 bg-red-50 border border-red-200 rounded-xl p-4">
          <p className="text-sm text-red-700">
            {error}
          </p>
        </div>
      )}
    </div>
  );
}

export default Reports;