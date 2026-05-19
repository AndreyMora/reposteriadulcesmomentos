import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { InsumosForm } from "./components/InsumosForm";
import { InsumosTable } from "./components/InsumosTable";
import { insumosService } from "@/lib/services/insumosService";

export function InsumosPage() {
  const [insumos, setInsumos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [editingInsumo, setEditingInsumo] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchInsumos();
  }, []);

  const fetchInsumos = async (query) => {
    try {
      setLoading(true);
      const data = await insumosService.list(query);
      setInsumos(data);
    } catch (error) {
      toast.error("Error al cargar insumos");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (value) => {
    setSearch(value);
    fetchInsumos(value);
  };

  const handleCreate = async (payload) => {
    try {
      await insumosService.create(payload);
      toast.success("Insumo guardado");
      setShowForm(false);
      setEditingInsumo(null);
      fetchInsumos(search);
    } catch (error) {
      toast.error(error.response?.data?.message || "Error al crear insumo");
    }
  };

  const handleUpdate = async (id, payload) => {
    try {
      await insumosService.update(id, payload);
      toast.success("Insumo actualizado");
      setShowForm(false);
      setEditingInsumo(null);
      fetchInsumos(search);
    } catch (error) {
      toast.error(error.response?.data?.message || "Error al actualizar insumo");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar este insumo?")) {
      return;
    }

    try {
      await insumosService.remove(id);
      toast.success("Insumo eliminado");
      fetchInsumos(search);
    } catch (error) {
      toast.error(error.response?.data?.message || "Error al eliminar insumo");
    }
  };

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <div className="flex flex-col gap-4 rounded-xl bg-muted/50 p-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Insumos</h1>
          <p className="text-sm text-muted-foreground">Gestiona los insumos del inventario.</p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <Input
            placeholder="Buscar por nombre"
            value={search}
            onChange={(event) => handleSearch(event.target.value)}
            className="min-w-[220px]"
          />
          <Button onClick={() => { setShowForm(true); setEditingInsumo(null); }}>
            Nuevo insumo
          </Button>
        </div>
      </div>

      {showForm && (
        <InsumosForm
          insumo={editingInsumo}
          onSubmit={editingInsumo ? (data) => handleUpdate(editingInsumo.id, data) : handleCreate}
          onCancel={() => { setShowForm(false); setEditingInsumo(null); }}
        />
      )}

      <InsumosTable
        loading={loading}
        data={insumos}
        onEdit={(item) => { setEditingInsumo(item); setShowForm(true); }}
        onDelete={handleDelete}
      />
    </div>
  );
}
