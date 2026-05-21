import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { ProveedoresForm } from "./components/ProveedoresForm";
import { ProveedoresTable } from "./components/ProveedoresTable";
import { proveedoresService } from "@/lib/services/proveedoresService";

export function ProveedoresView() {
  const [proveedores, setProveedores] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [editingProveedor, setEditingProveedor] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    fetchProveedores();
  }, []);

  const fetchProveedores = async (query) => {
    try {
      setLoading(true);
      const data = await proveedoresService.list(query);
      setProveedores(Array.isArray(data) ? data : []);
    } catch (error) {
      toast.error("Error al cargar proveedores");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (value) => {
    setSearch(value);
    fetchProveedores(value);
  };

  const handleCreate = async (payload) => {
    try {
      await proveedoresService.create(payload);
      toast.success("Proveedor guardado");
      setShowForm(false);
      setEditingProveedor(null);
      fetchProveedores(search);
    } catch (error) {
      toast.error(error.response?.data?.message || "Error al crear proveedor");
    }
  };

  const handleUpdate = async (id, payload) => {
    try {
      await proveedoresService.update(id, payload);
      toast.success("Proveedor actualizado");
      setShowForm(false);
      setEditingProveedor(null);
      fetchProveedores(search);
    } catch (error) {
      toast.error(error.response?.data?.message || "Error al actualizar proveedor");
    }
  };

  const handleDelete = async (id) => {
    setDeleteTarget(id);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await proveedoresService.remove(deleteTarget);
      toast.success("Proveedor eliminado");
      fetchProveedores(search);
    } catch (error) {
      toast.error(error.response?.data?.message || "Error al eliminar proveedor");
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <div className="flex flex-col gap-4 rounded-xl bg-muted/50 p-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Proveedores</h1>
          <p className="text-sm text-muted-foreground">
            Gestiona los proveedores del sistema.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <Input
            placeholder="Buscar proveedor"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="min-w-[220px]"
          />
          <Button onClick={() => { setShowForm(true); setEditingProveedor(null); }}>
            Nuevo proveedor
          </Button>
        </div>
      </div>

      {showForm && (
        <ProveedoresForm
          proveedor={editingProveedor}
          onSubmit={
            editingProveedor
              ? (data) => handleUpdate(editingProveedor.id, data)
              : handleCreate
          }
          onCancel={() => {
            setShowForm(false);
            setEditingProveedor(null);
          }}
        />
      )}

      <ProveedoresTable
        loading={loading}
        data={proveedores}
        onEdit={(item) => {
          setEditingProveedor(item);
          setShowForm(true);
        }}
        onDelete={handleDelete}
      />

      <ConfirmDialog
        open={deleteTarget !== null}
        title="Eliminar proveedor"
        message="¿Estás seguro de eliminar este proveedor? Esta acción no se puede deshacer."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}