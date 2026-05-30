import * as React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { pedidosService } from "@/lib/services/pedidosService";
import { toast } from "sonner";

export function usePedidos() {
  const queryClient = useQueryClient();
  const [search, setSearch] = React.useState("");
  const [selected, setSelected] = React.useState(null);
  const [showForm, setShowForm] = React.useState(false);
  const [editing, setEditing] = React.useState(null);

  const { data: pedidos = [], isLoading, isError, error } = useQuery({
    queryKey: ["pedidos"],
    queryFn: pedidosService.list,
  });

  const filtered = React.useMemo(() => {
    if (!search.trim()) return pedidos;
    const q = search.toLowerCase();
    return pedidos.filter((p) => {
      const cliente = `${p.cliente?.nombre || ""} ${p.cliente?.apellido || ""}`.toLowerCase();
      return cliente.includes(q) || p.estado?.toLowerCase().includes(q);
    });
  }, [pedidos, search]);

  const createMutation = useMutation({
    mutationFn: pedidosService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pedidos"] });
      toast.success("Pedido Registrado", {
        position: "top-center",
        description: "El pedido ha sido ingresado correctamente.",
        duration: 4000,
      });
      setShowForm(false); setEditing(null);
    },
    onError: (err) => {
      toast.error("Error de Registro", {
        position: "top-center",
        description: err.response?.data?.message || "No se pudo registrar el pedido.",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, payload }) => pedidosService.update(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pedidos"] });
      toast.success("Pedido Actualizado", {
        position: "top-center",
        description: "El pedido se actualizó correctamente.",
        duration: 4000,
      });
      setShowForm(false); setEditing(null); setSelected(null);
    },
    onError: (err) => {
      toast.error("Error de Actualización", {
        position: "top-center",
        description: err.response?.data?.message || "No se pudo actualizar el pedido.",
      });
    },
  });

  return {
    pedidos, filtered, isLoading, isError, error,
    search, setSearch,
    selected, setSelected,
    showForm, setShowForm,
    editing, setEditing,
    handleSubmit: (data) => {
      if (editing) updateMutation.mutate({ id: editing.id, payload: data });
      else createMutation.mutate(data);
    },
    handleUpdate: (id, data) => updateMutation.mutate({ id, payload: data }),
    isSubmitting: createMutation.isPending || updateMutation.isPending,
    openCreate: () => { setEditing(null); setShowForm(true); },
    openEdit: (p) => { setEditing(p); setShowForm(true); },
  };
}
