import { apiClient } from "@/lib/axios-client";

export const pedidosService = {
  list: () =>
    apiClient.get("/pedidos").then((response) => response.data),
  getById: (id) =>
    apiClient.get(`/pedidos/${id}`).then((response) => response.data),
  create: (payload) =>
    apiClient.post("/pedidos", payload).then((response) => response.data),
  update: (id, payload) =>
    apiClient.put(`/pedidos/${id}`, payload).then((response) => response.data),
  remove: (id) =>
    apiClient.delete(`/pedidos/${id}`).then((response) => response.data),
};
