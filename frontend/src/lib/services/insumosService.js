import { apiClient } from "@/lib/axios-client";

export const insumosService = {
  list: (search) =>
    apiClient
      .get("/insumos", { params: search ? { search } : {} })
      .then((response) => response.data),
  getById: (id) => apiClient.get(`/insumos/${id}`).then((response) => response.data),
  create: (payload) => apiClient.post("/insumos", payload).then((response) => response.data),
  update: (id, payload) => apiClient.put(`/insumos/${id}`, payload).then((response) => response.data),
  remove: (id) => apiClient.delete(`/insumos/${id}`).then((response) => response.data),
};
