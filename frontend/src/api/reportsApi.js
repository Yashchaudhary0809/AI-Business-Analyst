import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000";

export const downloadExcelReport = async () => {
  const response = await axios.get(
    `${BASE_URL}/reports/excel`,
    {
      responseType: "blob",
    }
  );

  downloadFile(
    response.data,
    "business_analytics.xlsx"
  );
};

export const downloadPDFReport = async () => {
  const response = await axios.get(
    `${BASE_URL}/reports/pdf`,
    {
      responseType: "blob",
    }
  );

  downloadFile(
    response.data,
    "business_analytics.pdf"
  );
};

const downloadFile = (data, filename) => {
  const url = window.URL.createObjectURL(
    new Blob([data])
  );

  const link = document.createElement("a");

  link.href = url;
  link.setAttribute("download", filename);

  document.body.appendChild(link);

  link.click();

  link.remove();

  window.URL.revokeObjectURL(url);
};