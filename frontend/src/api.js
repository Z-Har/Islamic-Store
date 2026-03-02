// src/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8001/api",
});

// Set token dynamically
export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
};

// Initialize token from localStorage if exists
const token = localStorage.getItem("token");
if (token) setAuthToken(token);

export default api;