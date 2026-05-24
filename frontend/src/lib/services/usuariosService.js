import { apiClient } from "@/lib/axios-client";

export const usuariosService = {
  list: () => apiClient.get("/users").then((r) => r.data),
  getById: (id) => apiClient.get(`/users/${id}`).then((r) => r.data),
  create: (payload) => apiClient.post("/users", payload).then((r) => r.data),
  update: (id, payload) => apiClient.put(`/users/${id}`, payload).then((r) => r.data),
  remove: (id) => apiClient.delete(`/users/${id}`).then((r) => r.data),
};
