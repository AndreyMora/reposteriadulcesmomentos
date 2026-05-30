import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { comprasService } from "@/lib/services/comprasService";
import { toast } from "sonner";

export function useCompras() {
  const queryClient = useQueryClient();

  // Obtener lista de compras
  const { data: compras = [], isLoading, isError, error } = useQuery({
    queryKey: ["compras"],
    queryFn: comprasService.list,
  });

  // Crear nueva compra
  const createCompraMutation = useMutation({
    mutationFn: comprasService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["compras"] });
      queryClient.invalidateQueries({ queryKey: ["insumos"] });
      toast.success("Compra Registrada", {
        position: "top-center",
        description: "La compra ha sido registrada correctamente.",
        duration: 4000,
      });
    },
    onError: (err) => {
      toast.error("Error al Registrar Compra", {
        position: "top-center",
        description: err.response?.data?.message || "Ocurrió un error inesperado al registrar la compra.",
      });
    },
  });

  return {
    compras,
    isLoading,
    isError,
    error,
    createCompraMutation,
    // Mantener compatibilidad con código anterior que usaba comprasQuery
    comprasQuery: { data: compras, isLoading, isError, error },
  };
}