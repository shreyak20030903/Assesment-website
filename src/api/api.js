// src/api/api.js
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080",
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

// normalize image path
export function normalizePath(path) {
  if (!path) return null;
  if (path.startsWith("http")) return path;

  return `${API.defaults.baseURL}/${path.replace(/^\/+/, "")}`;
}

// PROJECTS
export const getProjects = () => API.get("/api/projects");
export const addProject = (metaObj, file) => {
  const fd = new FormData();
  fd.append("meta", JSON.stringify(metaObj));
  fd.append("image", file);

  return API.post("/api/projects", fd, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

// CLIENTS
export const getClients = () => API.get("/api/clients");
export const addClient = (metaObj, file) => {
  const fd = new FormData();
  fd.append("meta", JSON.stringify(metaObj));
  fd.append("image", file);

  return API.post("/api/clients", fd, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

// CONTACT + NEWSLETTER
export const sendContact = (payload) => API.post("/api/contacts", payload);
export const subscribeEmail = (payload) =>
  API.post("/api/newsletter/subscribe", payload);

export default API;
