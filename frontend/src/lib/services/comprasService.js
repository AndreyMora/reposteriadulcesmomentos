import { apiClient } from "@/lib/axios-client";

export const comprasService = {
  list: () => apiClient.get("/compras").then((r) => r.data),
  getById: (id) => apiClient.get(`/compras/${id}`).then((r) => r.data),
  create: (payload) => apiClient.post("/compras", payload).then((r) => r.data),
};
