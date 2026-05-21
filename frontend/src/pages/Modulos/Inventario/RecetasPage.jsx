import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { RecetasForm } from "./components/RecetasForm";
import { RecetasTable } from "./components/RecetasTable";
import { recetasService } from "@/lib/services/recetasService";
import { insumosService } from "@/lib/services/insumosService";

export function RecetasPage() {
  const [recetas, setRecetas] = useState([]);
  const [insumos, setInsumos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingReceta, setEditingReceta] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    fetchRecetas();
    fetchInsumos();
  }, []);

  const fetchRecetas = async () => {
    try {
      setLoading(true);
      const data = await recetasService.list();
      setRecetas(data);
    } catch (error) {
      toast.error("Error al cargar recetas");
    } finally {
      setLoading(false);
    }
  };

  const fetchInsumos = async () => {
    try {
      const data = await insumosService.list();
      setInsumos(data);
    } catch (error) {
      toast.error("Error al cargar insumos");
    }
  };

  const handleCreate = async (payload) => {
    try {
      await recetasService.create(payload);
      toast.success("Receta guardada");
      setShowForm(false);
      setEditingReceta(null);
      fetchRecetas();
    } catch (error) {
      toast.error(error.response?.data?.message || "Error al crear receta");
    }
  };

  const handleUpdate = async (id, payload) => {
    try {
      await recetasService.update(id, payload);
      toast.success("Receta actualizada");
      setShowForm(false);
      setEditingReceta(null);
      fetchRecetas();
    } catch (error) {
      toast.error(error.response?.data?.message || "Error al actualizar receta");
    }
  };

  const handleDelete = async (id) => {
    setDeleteTarget(id);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await recetasService.remove(deleteTarget);
      toast.success("Receta eliminada");
      fetchRecetas();
    } catch (error) {
      toast.error(error.response?.data?.message || "Error al eliminar receta");
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <div className="flex flex-col gap-4 rounded-xl bg-muted/50 p-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Recetas de insumos</h1>
          <p className="text-sm text-muted-foreground">Define combinaciones de insumos para usar en productos.</p>
        </div>
        <Button onClick={() => { setShowForm(true); setEditingReceta(null); }}>
          Nueva receta
        </Button>
      </div>

      {showForm && (
        <RecetasForm
          recipe={editingReceta}
          insumos={insumos}
          onSubmit={editingReceta ? (data) => handleUpdate(editingReceta.id, data) : handleCreate}
          onCancel={() => { setShowForm(false); setEditingReceta(null); }}
        />
      )}

      <RecetasTable
        loading={loading}
        data={recetas}
        onEdit={(item) => { setEditingReceta(item); setShowForm(true); }}
        onDelete={handleDelete}
      />

      <ConfirmDialog
        open={deleteTarget !== null}
        title="Eliminar receta"
        message="¿Estás seguro de eliminar esta receta? Esta acción no se puede deshacer."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
