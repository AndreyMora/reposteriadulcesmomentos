import { apiClient } from "@/lib/axios-client";

export const productosService = {
  list: () => apiClient.get("/productos").then((response) => response.data),
  getById: (id) => apiClient.get(`/productos/${id}`).then((response) => response.data),
  create: (payload) => apiClient.post("/productos", payload).then((response) => response.data),
  update: (id, payload) => apiClient.put(`/productos/${id}`, payload).then((response) => response.data),
  remove: (id) => apiClient.delete(`/productos/${id}`).then((response) => response.data),
};
