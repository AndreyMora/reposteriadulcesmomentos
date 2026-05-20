import { apiClient } from "@/lib/axios-client";

export const proveedoresService = {
    list: () =>
        apiClient
        .get("/proveedores")
        .then((response) => response.data),

    getById: (id) =>
        apiClient
        .get(`/proveedores/${id}`)
        .then((response) => response.data),

    create: (payload) =>
        apiClient
        .post("/proveedores", payload)
        .then((response) => response.data),

    update: (id, payload) =>
        apiClient
        .put(`/proveedores/${id}`, payload)
        .then((response) => response.data),

    remove: (id) =>
        apiClient
        .delete(`/proveedores/${id}`)
        .then((response) => response.data),
};