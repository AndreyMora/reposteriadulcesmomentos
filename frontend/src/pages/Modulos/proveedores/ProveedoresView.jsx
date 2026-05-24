import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Loader2,
  AlertTriangle,
} from "lucide-react";
import { useProveedores } from "@/hooks/useProveedores";
import * as React from "react";

export function ProveedoresView() {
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
  } = useProveedores();

  const [form, setForm] = React.useState({
    nombre: "",
    contacto: "",
    telefono: "",
    direccion: "",
    correo: "",
  });

  // Sync form when selected changes
  React.useEffect(() => {
    if (selected) {
      setForm({
        nombre: selected.nombre || "",
        contacto: selected.contacto || "",
        telefono: selected.telefono || "",
        direccion: selected.direccion || "",
        correo: selected.correo || "",
      });
    } else {
      setForm({ nombre: "", contacto: "", telefono: "", direccion: "", correo: "" });
    }
  }, [selected]);

  const onSubmit = (e) => {
    e.preventDefault();
    handleSubmit(form);
  };

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min" >
      {/* Header */}
      <div className="flex items-center justify-between m-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Proveedores</h1>
          <p className="text-sm text-muted-foreground">
            Gestión de proveedores del sistema.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="mr-2 h-4 w-4" />
          Nuevo proveedor
        </Button>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 m-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Buscar proveedor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span className="text-sm text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? "proveedor" : "proveedores"}
        </span>
      </div>

      {/* Table */}
      <div className="rounded-md border m-6 bg-background">
        {isLoading ? (
          <div className="p-6 space-y-4">
            {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center p-12 gap-3 text-center">
            <AlertTriangle className="h-8 w-8 text-destructive" />
            <p className="text-sm text-muted-foreground">{error?.message || "Error al cargar proveedores."}</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-muted-foreground">
            {search ? "No se encontraron proveedores." : "No hay proveedores registrados."}
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Contacto</TableHead>
                <TableHead>Teléfono</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Dirección</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.nombre}</TableCell>
                  <TableCell className="text-muted-foreground">{p.contacto || "—"}</TableCell>
                  <TableCell className="text-muted-foreground">{p.telefono || "—"}</TableCell>
                  <TableCell className="text-muted-foreground">{p.correo || "—"}</TableCell>
                  <TableCell className="text-muted-foreground max-w-[180px] truncate" title={p.direccion}>{p.direccion || "—"}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(p)}>
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(p)}>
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

      {/* Sheet formulario */}
      <Sheet open={isSheetOpen} onOpenChange={(open) => !open && closeSheet()}>
        <SheetContent side="right" className="sm:max-w-md flex flex-col p-0">
          <SheetHeader className="p-6 border-b">
            <SheetTitle>{selected ? "Editar proveedor" : "Nuevo proveedor"}</SheetTitle>
            <SheetDescription>
              {selected ? "Actualiza los datos del proveedor." : "Ingresa los datos del nuevo proveedor."}
            </SheetDescription>
          </SheetHeader>
          <form onSubmit={onSubmit} className="flex-1 flex flex-col justify-between overflow-y-auto">
            <div className="p-6 space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="nombre">Nombre *</Label>
                <Input id="nombre" required value={form.nombre} onChange={(e) => setForm(f => ({ ...f, nombre: e.target.value }))} placeholder="Proveedor XYZ" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="contacto">Persona de contacto</Label>
                <Input id="contacto" value={form.contacto} onChange={(e) => setForm(f => ({ ...f, contacto: e.target.value }))} placeholder="Juan García" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="telefono">Teléfono</Label>
                <Input id="telefono" value={form.telefono} onChange={(e) => setForm(f => ({ ...f, telefono: e.target.value }))} placeholder="55551234" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="correo">Email</Label>
                <Input id="correo" type="email" value={form.correo} onChange={(e) => setForm(f => ({ ...f, correo: e.target.value }))} placeholder="contacto@proveedor.com" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="direccion">Dirección</Label>
                <Input id="direccion" value={form.direccion} onChange={(e) => setForm(f => ({ ...f, direccion: e.target.value }))} placeholder="Av. Principal #456" />
              </div>
            </div>
            <SheetFooter className="p-6 border-t flex flex-row gap-3 justify-end">
              <Button type="button" variant="outline" onClick={closeSheet} disabled={isSubmitting}>Cancelar</Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Guardando...</> : (selected ? "Guardar cambios" : "Crear proveedor")}
              </Button>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>

      {/* Modal confirmación borrado */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-card border w-full max-w-sm rounded-lg p-6 shadow-lg space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive/10 text-destructive shrink-0">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">¿Eliminar proveedor?</h3>
                <p className="text-sm text-muted-foreground">
                  Se eliminará <strong>{deleteTarget.nombre}</strong>. Esta acción no se puede deshacer.
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setDeleteTarget(null)} disabled={isDeleting}>Cancelar</Button>
              <Button variant="destructive" onClick={confirmDelete} disabled={isDeleting}>
                {isDeleting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Eliminando...</> : "Eliminar"}
              </Button>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}