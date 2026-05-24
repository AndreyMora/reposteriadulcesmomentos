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
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, Search, Edit2, Trash2, AlertTriangle } from "lucide-react";
import { useRecetas } from "@/hooks/useRecetas";
import { useInsumos } from "@/hooks/useInsumos";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { RecetasForm } from "./components/RecetasForm";

export function RecetasPage() {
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
  } = useRecetas();

  // Insumos needed for RecetasForm
  const { insumos } = useInsumos();

  if (isSheetOpen) {
    return (
      <div className="py-4">
        <RecetasForm
          recipe={selected}
          insumos={insumos}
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
            placeholder="Buscar receta..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button onClick={openCreate}>
          <Plus className="mr-2 h-4 w-4" />
          Nueva receta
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
            <p className="text-sm text-muted-foreground">{error?.message || "Error al cargar recetas."}</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-muted-foreground">
            {search ? "No se encontraron recetas." : "No hay recetas registradas."}
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Descripción</TableHead>
                <TableHead>Cantidad</TableHead>
                <TableHead>Núm. insumos</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((receta) => (
                <TableRow key={receta.id}>
                  <TableCell className="font-medium">{receta.nombre}</TableCell>
                  <TableCell className="text-muted-foreground max-w-[200px] truncate" title={receta.descripcion}>
                    {receta.descripcion || "—"}
                  </TableCell>
                  <TableCell>{receta.cantidad ?? "—"}</TableCell>
                  <TableCell>{receta.detalleReceta?.length ?? receta.insumos?.length ?? "—"}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(receta)}>
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(receta)}>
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
        title="Eliminar receta"
        message={`¿Estás seguro de eliminar "${deleteTarget?.nombre}"? Esta acción no se puede deshacer.`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
