import * as React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { recetasService } from "@/lib/services/recetasService";
import { toast } from "sonner";

export function useRecetas() {
  const queryClient = useQueryClient();
  const [search, setSearch] = React.useState("");
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);
  const [selected, setSelected] = React.useState(null);
  const [deleteTarget, setDeleteTarget] = React.useState(null);

  const { data: recetas = [], isLoading, isError, error } = useQuery({
    queryKey: ["recetas"],
    queryFn: recetasService.list,
  });

  const filtered = React.useMemo(() => {
    if (!search.trim()) return recetas;
    return recetas.filter((r) => r.nombre?.toLowerCase().includes(search.toLowerCase()));
  }, [recetas, search]);

  const createMutation = useMutation({
    mutationFn: recetasService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["recetas"] });
      toast.success("Receta Registrada", {
        position: "top-center",
        description: "La receta ha sido creada correctamente.",
        duration: 4000,
      });
      setIsSheetOpen(false); setSelected(null);
    },
    onError: (err) => {
      toast.error("Error de Registro", {
        position: "top-center",
        description: err.response?.data?.message || "No se pudo registrar la receta.",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }) => recetasService.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["recetas"] });
      toast.success("Cambios Guardados", {
        position: "top-center",
        description: "La receta se actualizó correctamente.",
        duration: 4000,
      });
      setIsSheetOpen(false); setSelected(null);
    },
    onError: (err) => {
      toast.error("Error de Actualización", {
        position: "top-center",
        description: err.response?.data?.message || "No se pudo actualizar la receta.",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: recetasService.remove,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["recetas"] });
      toast.success("Receta Eliminada", {
        position: "top-center",
        description: "La receta fue removida del sistema.",
        duration: 4500,
      });
      setDeleteTarget(null);
    },
    onError: (err) => {
      toast.error("Error de Eliminación", {
        position: "top-center",
        description: err.response?.data?.message || "No se pudo eliminar la receta.",
      });
    },
  });

  return {
    recetas, filtered, isLoading, isError, error,
    search, setSearch,
    isSheetOpen, selected,
    openCreate: () => { setSelected(null); setIsSheetOpen(true); },
    openEdit: (r) => { setSelected(r); setIsSheetOpen(true); },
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
