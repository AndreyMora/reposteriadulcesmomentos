import { apiClient } from "@/lib/axios-client";

export const metodosPagoService = {
  list: () => apiClient.get("/metodos-pago").then((r) => r.data),
};
