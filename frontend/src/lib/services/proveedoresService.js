import { apiClient } from "@/lib/axios-client";

export const proveedoresService = {
    list: (search) =>
        apiClient
        .get("/proveedores", { params: search ? { search } : {} })
        .then((res) => res.data),

    getById: (id) =>
        apiClient.get(`/proveedores/${id}`).then((res) => res.data),

    create: (payload) =>
        apiClient.post("/proveedores", payload).then((res) => res.data),

    update: (id, payload) =>
        apiClient.put(`/proveedores/${id}`, payload).then((res) => res.data),

    remove: (id) =>
        apiClient.delete(`/proveedores/${id}`).then((res) => res.data),
};