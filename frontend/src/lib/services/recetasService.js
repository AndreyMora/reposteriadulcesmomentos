import { apiClient } from "@/lib/axios-client";

export const recetasService = {
  list: () => apiClient.get("/recetas").then((response) => response.data),
  getById: (id) => apiClient.get(`/recetas/${id}`).then((response) => response.data),
  create: (payload) => apiClient.post("/recetas", payload).then((response) => response.data),
  update: (id, payload) => apiClient.put(`/recetas/${id}`, payload).then((response) => response.data),
  remove: (id) => apiClient.delete(`/recetas/${id}`).then((response) => response.data),
};
