import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { ProductosForm } from "./components/ProductosForm";
import { ProductosTable } from "./components/ProductosTable";
import { productosService } from "@/lib/services/productosService";
import { recetasService } from "@/lib/services/recetasService";

export function ProductosPage() {
  const [productos, setProductos] = useState([]);
  const [recetas, setRecetas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingProducto, setEditingProducto] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    fetchProductos();
    fetchRecetas();
  }, []);

  const fetchProductos = async () => {
    try {
      setLoading(true);
      const data = await productosService.list();
      setProductos(data);
    } catch (error) {
      toast.error("Error al cargar productos");
    } finally {
      setLoading(false);
    }
  };

  const fetchRecetas = async () => {
    try {
      const data = await recetasService.list();
      setRecetas(data);
    } catch (error) {
      toast.error("Error al cargar recetas");
    }
  };

  const handleCreate = async (payload) => {
    try {
      await productosService.create(payload);
      toast.success("Producto creado");
      setShowForm(false);
      setEditingProducto(null);
      fetchProductos();
    } catch (error) {
      toast.error(error.response?.data?.message || "Error al crear producto");
    }
  };

  const handleUpdate = async (id, payload) => {
    try {
      await productosService.update(id, payload);
      toast.success("Producto actualizado");
      setShowForm(false);
      setEditingProducto(null);
      fetchProductos();
    } catch (error) {
      toast.error(error.response?.data?.message || "Error al actualizar producto");
    }
  };

  const handleDelete = async (id) => {
    setDeleteTarget(id);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await productosService.remove(deleteTarget);
      toast.success("Producto eliminado");
      fetchProductos();
    } catch (error) {
      toast.error(error.response?.data?.message || "Error al eliminar producto");
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <div className="flex flex-col gap-4 rounded-xl bg-muted/50 p-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Productos</h1>
          <p className="text-sm text-muted-foreground">Crea productos a partir de recetas existentes.</p>
        </div>
        <Button onClick={() => { setShowForm(true); setEditingProducto(null); }}>
          Nuevo producto
        </Button>
      </div>

      {showForm && (
        <ProductosForm
          product={editingProducto}
          recetas={recetas}
          onSubmit={editingProducto ? (data) => handleUpdate(editingProducto.id, data) : handleCreate}
          onCancel={() => { setShowForm(false); setEditingProducto(null); }}
        />
      )}

      <ProductosTable
        loading={loading}
        data={productos}
        onEdit={(item) => { setEditingProducto(item); setShowForm(true); }}
        onDelete={handleDelete}
      />

      <ConfirmDialog
        open={deleteTarget !== null}
        title="Eliminar producto"
        message="¿Estás seguro de eliminar este producto? Esta acción no se puede deshacer."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
