import axios from "axios";

const API_BASE = "http://localhost:8080/api/v1/import";

export const uploadFile = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  const res = await axios.post(`${API_BASE}/catalog`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

export const getJobStatus = async (jobId) => {
  const res = await axios.get(`${API_BASE}/catalog/${jobId}/status`);
  return res.data;
};

export const getCatalogs = async () => {
  const res = await axios.get(`${API_BASE}/catalog`);
  return res.data;
};

export const deleteJob = async (jobId) => {
  await axios.delete(`${API_BASE}/catalog/${jobId}`);
};

export const downloadCatalog = async (jobId, fileName) => {
  const res = await axios.get(`${API_BASE}/catalog/${jobId}/download`, {
    responseType: "blob",
  });
  const url  = window.URL.createObjectURL(new Blob([res.data]));
  const link = document.createElement("a");
  link.href  = url;
  link.setAttribute("download", fileName || `catalog-${jobId}.xlsx`);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};

export const updateFileName = async (jobId, fileName) => {
  await axios.patch(`${API_BASE}/catalog/${jobId}/filename`, { fileName });
};

export const updateStatus = async (jobId, status) => {
  await axios.patch(`${API_BASE}/catalog/${jobId}/status`, { status });
};
