import { apiClient } from "@/lib/axios-client";

export const clientesService = {
  list: () => apiClient.get("/clientes").then((r) => r.data),
  getById: (id) => apiClient.get(`/clientes/${id}`).then((r) => r.data),
  create: (payload) => apiClient.post("/clientes", payload).then((r) => r.data),
  update: (id, payload) => apiClient.put(`/clientes/${id}`, payload).then((r) => r.data),
  remove: (id) => apiClient.delete(`/clientes/${id}`).then((r) => r.data),
};
