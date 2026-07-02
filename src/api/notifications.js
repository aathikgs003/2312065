import axios from "axios";

const API = axios.create({
  baseURL: "http://4.224.186.213/evaluation-service/notifications",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const list = async (params) => {
  const res = await API.get("/", { params });
  return res.data.data;
};

export const getOne = async (id) => {
  const res = await API.get(`/${id}`);
  return res.data.data;
};

export const read = async (id) => {
  const res = await API.patch(`/${id}/read`, {
    isRead: true,
  });

  return res.data.data;
};

export const remove = async (id) => {
  await API.delete(`/${id}`);
};
export const getStats = async () => {
  const res = await API.get("/stats");
  return res.data.data;
};