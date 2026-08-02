import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export const getDashboardSummary = async () => {
  const response = await api.get("/dashboard/");
  return response.data;
};