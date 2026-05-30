import * as React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { productosService } from "@/lib/services/productosService";
import { toast } from "sonner";

export function useProductos() {
  const queryClient = useQueryClient();
  const [search, setSearch] = React.useState("");
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);
  const [selected, setSelected] = React.useState(null);
  const [deleteTarget, setDeleteTarget] = React.useState(null);

  const { data: productos = [], isLoading, isError, error } = useQuery({
    queryKey: ["productos"],
    queryFn: productosService.list,
  });

  const filtered = React.useMemo(() => {
    if (!search.trim()) return productos;
    return productos.filter((p) => p.nombre?.toLowerCase().includes(search.toLowerCase()));
  }, [productos, search]);

  const createMutation = useMutation({
    mutationFn: productosService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["productos"] });
      toast.success("Producto Registrado", {
        position: "top-center",
        description: "El producto ha sido creado correctamente.",
        duration: 4000,
      });
      setIsSheetOpen(false); setSelected(null);
    },
    onError: (err) => {
      toast.error("Error de Registro", {
        position: "top-center",
        description: err.response?.data?.message || "No se pudo registrar el producto.",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }) => productosService.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["productos"] });
      toast.success("Cambios Guardados", {
        position: "top-center",
        description: "El producto se actualizó correctamente.",
        duration: 4000,
      });
      setIsSheetOpen(false); setSelected(null);
    },
    onError: (err) => {
      toast.error("Error de Actualización", {
        position: "top-center",
        description: err.response?.data?.message || "No se pudo actualizar el producto.",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: productosService.remove,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["productos"] });
      toast.success("Producto Eliminado", {
        position: "top-center",
        description: "El producto fue removido del sistema.",
        duration: 4500,
      });
      setDeleteTarget(null);
    },
    onError: (err) => {
      toast.error("Error de Eliminación", {
        position: "top-center",
        description: err.response?.data?.message || "No se pudo eliminar el producto.",
      });
    },
  });

  return {
    productos, filtered, isLoading, isError, error,
    search, setSearch,
    isSheetOpen, selected,
    openCreate: () => { setSelected(null); setIsSheetOpen(true); },
    openEdit: (p) => { setSelected(p); setIsSheetOpen(true); },
    closeSheet: () => { setIsSheetOpen(false); setSelected(null); },
    handleSubmit: (data) => {
      if (selected) updateMutation.mutate({ id: selected.id, payload: data });
      else createMutation.mutate(data);
    },
    isSubmitting: createMutation.isPending || updateMutation.isPending,
    deleteTarget, setDeleteTarget,
    confirmDelete: () => deleteTarget && deleteMutation.mutate(deleteTarget.id),
    isDeleting: deleteMutation.isPending,
  };
}
