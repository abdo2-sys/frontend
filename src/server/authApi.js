import axios from "axios";

const AUTH_BASE = "http://localhost:8080/clients";

export const login = async (email, motDePasse) => {
  const res = await axios.post(`${AUTH_BASE}/login`, { email, motDePasse });
  return res.data;
};

export const register = async (nom, email, motDePasse) => {
  const res = await axios.post(`${AUTH_BASE}/register`, { nom, email, motDePasse });
  return res.data;
};
