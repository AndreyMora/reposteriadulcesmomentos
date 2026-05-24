import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, Search, Edit2, Trash2, AlertTriangle } from "lucide-react";
import { useProductos } from "@/hooks/useProductos";
import { useRecetas } from "@/hooks/useRecetas";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { ProductosForm } from "./components/ProductosForm";

function formatQ(amount) {
  return `Q ${Number(amount || 0).toFixed(2)}`;
}

export function ProductosPage() {
  const {
    filtered,
    isLoading,
    isError,
    error,
    search,
    setSearch,
    isSheetOpen,
    selected,
    openCreate,
    openEdit,
    closeSheet,
    handleSubmit,
    isSubmitting,
    deleteTarget,
    setDeleteTarget,
    confirmDelete,
    isDeleting,
  } = useProductos();

  // Recetas needed for ProductosForm
  const { recetas } = useRecetas();

  if (isSheetOpen) {
    return (
      <div className="py-4">
        <ProductosForm
          product={selected}
          recetas={recetas}
          onSubmit={handleSubmit}
          onCancel={closeSheet}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 py-4">
      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Buscar producto..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button onClick={openCreate}>
          <Plus className="mr-2 h-4 w-4" />
          Nuevo producto
        </Button>
      </div>

      {/* Table */}
      <div className="rounded-md border">
        {isLoading ? (
          <div className="p-6 space-y-4">
            {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center gap-3 p-12 text-center">
            <AlertTriangle className="h-8 w-8 text-destructive" />
            <p className="text-sm text-muted-foreground">{error?.message || "Error al cargar productos."}</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-muted-foreground">
            {search ? "No se encontraron productos." : "No hay productos registrados."}
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Categoría</TableHead>
                <TableHead>Precio venta</TableHead>
                <TableHead>Cantidad</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((producto) => (
                <TableRow key={producto.id}>
                  <TableCell className="font-medium">{producto.nombre}</TableCell>
                  <TableCell className="text-muted-foreground">{producto.categoria?.nombre || "—"}</TableCell>
                  <TableCell>{producto.precio_venta ? formatQ(producto.precio_venta) : "—"}</TableCell>
                  <TableCell>{producto.cantidad ?? "—"}</TableCell>
                  <TableCell>
                    <Badge variant={producto.activo !== false ? "default" : "secondary"}>
                      {producto.activo !== false ? "Activo" : "Inactivo"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(producto)}>
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(producto)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      <ConfirmDialog
        open={deleteTarget !== null}
        title="Eliminar producto"
        message={`¿Estás seguro de eliminar "${deleteTarget?.nombre}"? Esta acción no se puede deshacer.`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
