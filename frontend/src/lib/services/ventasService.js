import { apiClient } from "@/lib/axios-client";

export const ventasService = {
  list: () => apiClient.get("/ventas").then((r) => r.data),
  getById: (id) => apiClient.get(`/ventas/${id}`).then((r) => r.data),
  create: (payload) => apiClient.post("/ventas", payload).then((r) => r.data),
};
