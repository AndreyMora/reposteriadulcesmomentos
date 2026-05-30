import * as React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { insumosService } from "@/lib/services/insumosService";
import { toast } from "sonner";

export function useInsumos() {
  const queryClient = useQueryClient();
  const [search, setSearch] = React.useState("");
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);
  const [selected, setSelected] = React.useState(null);
  const [deleteTarget, setDeleteTarget] = React.useState(null);

  const { data: insumos = [], isLoading, isError, error } = useQuery({
    queryKey: ["insumos"],
    queryFn: () => insumosService.list(),
  });

  const filtered = React.useMemo(() => {
    if (!search.trim()) return insumos;
    return insumos.filter((i) => i.nombre?.toLowerCase().includes(search.toLowerCase()));
  }, [insumos, search]);

  const createMutation = useMutation({
    mutationFn: insumosService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["insumos"] });
      toast.success("Insumo Registrado", {
        position: "top-center",
        description: "El insumo ha sido creado correctamente.",
        duration: 4000,
      });
      setIsSheetOpen(false); setSelected(null);
    },
    onError: (err) => {
      toast.error("Error de Registro", {
        position: "top-center",
        description: err.response?.data?.message || "No se pudo registrar el insumo.",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }) => insumosService.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["insumos"] });
      toast.success("Cambios Guardados", {
        position: "top-center",
        description: "El insumo se actualizó correctamente.",
        duration: 4000,
      });
      setIsSheetOpen(false); setSelected(null);
    },
    onError: (err) => {
      toast.error("Error de Actualización", {
        position: "top-center",
        description: err.response?.data?.message || "No se pudo actualizar el insumo.",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: insumosService.remove,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["insumos"] });
      toast.success("Insumo Eliminado", {
        position: "top-center",
        description: "El insumo fue removido del sistema.",
        duration: 4500,
      });
      setDeleteTarget(null);
    },
    onError: (err) => {
      toast.error("Error de Eliminación", {
        position: "top-center",
        description: err.response?.data?.message || "No se pudo eliminar el insumo.",
      });
    },
  });

  return {
    insumos, filtered, isLoading, isError, error,
    search, setSearch,
    isSheetOpen, selected,
    openCreate: () => { setSelected(null); setIsSheetOpen(true); },
    openEdit: (i) => { setSelected(i); setIsSheetOpen(true); },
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
