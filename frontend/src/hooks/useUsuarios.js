import * as React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { usuariosService } from "@/lib/services/usuariosService";
import { toast } from "sonner";

export function useUsuarios() {
  const queryClient = useQueryClient();
  const [search, setSearch] = React.useState("");
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);
  const [selected, setSelected] = React.useState(null);
  const [deleteTarget, setDeleteTarget] = React.useState(null);

  const { data: usuarios = [], isLoading, isError, error } = useQuery({
    queryKey: ["usuarios"],
    queryFn: usuariosService.list,
  });

  const filtered = React.useMemo(() => {
    if (!search.trim()) return usuarios;
    const q = search.toLowerCase();
    return usuarios.filter((u) =>
      u.email?.toLowerCase().includes(q) ||
      `${u.firstName || ""} ${u.lastName || ""}`.toLowerCase().includes(q)
    );
  }, [usuarios, search]);

  const createMutation = useMutation({
    mutationFn: usuariosService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["usuarios"] });
      toast.success("Usuario Creado", {
        position: "top-center",
        description: "El usuario ha sido registrado correctamente.",
        duration: 4000,
      });
      setIsSheetOpen(false); setSelected(null);
    },
    onError: (err) => {
      toast.error("Error de Registro", {
        position: "top-center",
        description: err.response?.data?.message || "No se pudo registrar el usuario.",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }) => usuariosService.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["usuarios"] });
      toast.success("Cambios Guardados", {
        position: "top-center",
        description: "El usuario se actualizó correctamente.",
        duration: 4000,
      });
      setIsSheetOpen(false); setSelected(null);
    },
    onError: (err) => {
      toast.error("Error de Actualización", {
        position: "top-center",
        description: err.response?.data?.message || "No se pudo actualizar el usuario.",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: usuariosService.remove,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["usuarios"] });
      toast.success("Usuario Eliminado", {
        position: "top-center",
        description: "El usuario fue removido del sistema.",
        duration: 4500,
      });
      setDeleteTarget(null);
    },
    onError: (err) => {
      toast.error("Error de Eliminación", {
        position: "top-center",
        description: err.response?.data?.message || "No se pudo eliminar el usuario.",
      });
    },
  });

  return {
    usuarios, filtered, isLoading, isError, error,
    search, setSearch,
    isSheetOpen, selected,
    openCreate: () => { setSelected(null); setIsSheetOpen(true); },
    openEdit: (u) => { setSelected(u); setIsSheetOpen(true); },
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
