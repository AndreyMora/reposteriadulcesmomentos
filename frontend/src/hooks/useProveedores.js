import * as React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { proveedoresService } from "@/lib/services/proveedoresService";
import { toast } from "sonner";

export function useProveedores() {
  const queryClient = useQueryClient();
  const [search, setSearch] = React.useState("");
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);
  const [selected, setSelected] = React.useState(null);
  const [deleteTarget, setDeleteTarget] = React.useState(null);

  const { data: proveedores = [], isLoading, isError, error } = useQuery({
    queryKey: ["proveedores"],
    queryFn: proveedoresService.list,
  });

  const filtered = React.useMemo(() => {
    if (!search.trim()) return proveedores;
    const q = search.toLowerCase();
    return proveedores.filter((p) => p.nombre?.toLowerCase().includes(q) || p.contacto?.toLowerCase().includes(q));
  }, [proveedores, search]);

  const createMutation = useMutation({
    mutationFn: proveedoresService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["proveedores"] });
      toast.success("Proveedor Registrado", {
        position: "top-center",
        description: "El proveedor ha sido registrado correctamente.",
        duration: 4000,
      });
      setIsSheetOpen(false);
      setSelected(null);
    },
    onError: (err) => {
      toast.error("Error de Registro", {
        position: "top-center",
        description: err.response?.data?.message || "No se pudo registrar el proveedor.",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }) => proveedoresService.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["proveedores"] });
      toast.success("Cambios Guardados", {
        position: "top-center",
        description: "El proveedor se actualizó correctamente.",
        duration: 4000,
      });
      setIsSheetOpen(false);
      setSelected(null);
    },
    onError: (err) => {
      toast.error("Error de Actualización", {
        position: "top-center",
        description: err.response?.data?.message || "No se pudo actualizar el proveedor.",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: proveedoresService.remove,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["proveedores"] });
      toast.success("Proveedor Eliminado", {
        position: "top-center",
        description: "El proveedor fue removido del sistema.",
        duration: 4500,
      });
      setDeleteTarget(null);
    },
    onError: (err) => {
      toast.error("Error de Eliminación", {
        position: "top-center",
        description: err.response?.data?.message || "No se pudo eliminar el proveedor.",
      });
    },
  });

  const openCreate = () => { setSelected(null); setIsSheetOpen(true); };
  const openEdit = (p) => { setSelected(p); setIsSheetOpen(true); };
  const closeSheet = () => { setIsSheetOpen(false); setSelected(null); };
  const handleSubmit = (data) => {
    if (selected) updateMutation.mutate({ id: selected.id, payload: data });
    else createMutation.mutate(data);
  };

  return {
    proveedores, filtered, isLoading, isError, error,
    search, setSearch,
    isSheetOpen, selected,
    openCreate, openEdit, closeSheet,
    handleSubmit,
    isSubmitting: createMutation.isPending || updateMutation.isPending,
    deleteTarget, setDeleteTarget,
    confirmDelete: () => deleteTarget && deleteMutation.mutate(deleteTarget.id),
    isDeleting: deleteMutation.isPending,
  };
}
