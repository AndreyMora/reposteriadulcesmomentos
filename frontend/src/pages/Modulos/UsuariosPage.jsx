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
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, Search, Edit2, Trash2, Loader2, AlertTriangle, Users } from "lucide-react";
import { useUsuarios } from "@/hooks/useUsuarios";
import * as React from "react";

const EMPTY_FORM = { firstName: "", lastName: "", email: "", password: "" };

export function UsuariosPage() {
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
  } = useUsuarios();

  const [form, setForm] = React.useState(EMPTY_FORM);

  React.useEffect(() => {
    if (selected) {
      setForm({
        firstName: selected.firstName || "",
        lastName: selected.lastName || "",
        email: selected.email || "",
        password: "",
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [selected]);

  const onSubmit = (e) => {
    e.preventDefault();
    const payload = { ...form };
    // Don't send empty password on edit
    if (selected && !payload.password) delete payload.password;
    handleSubmit(payload);
  };

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min" >
      {/* Header */}
      <div className="flex items-center justify-between m-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Usuarios</h1>
          <p className="text-sm text-muted-foreground">
            Gestión de usuarios del sistema.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="mr-2 h-4 w-4" />
          Nuevo usuario
        </Button>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 m-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Buscar por nombre o email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span className="text-sm text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? "usuario" : "usuarios"}
        </span>
      </div>

      {/* Table */}
      <div className="rounded-md border m-6 bg-background">
        {isLoading ? (
          <div className="p-6 space-y-4">
            {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center gap-3 p-12 text-center">
            <AlertTriangle className="h-8 w-8 text-destructive" />
            <p className="text-sm text-muted-foreground">{error?.message || "Error al cargar usuarios."}</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-3 p-12 text-center text-muted-foreground">
            <Users className="h-8 w-8" />
            <p>{search ? "No se encontraron usuarios." : "No hay usuarios registrados."}</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Rol</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((usuario) => (
                <TableRow key={usuario.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold uppercase">
                        {(usuario.firstName?.charAt(0) || "") + (usuario.lastName?.charAt(0) || "")}
                      </div>
                      {usuario.firstName} {usuario.lastName}
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{usuario.email}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">
                      {usuario.roles && usuario.roles.length > 0
                        ? usuario.roles.map((r) => r.name).join(", ")
                        : usuario.role || usuario.rol || "—"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={usuario.activo !== false ? "default" : "outline"}>
                      {usuario.activo !== false ? "Activo" : "Inactivo"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(usuario)} title="Editar">
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(usuario)} title="Eliminar">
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
            <SheetTitle>{selected ? "Editar usuario" : "Nuevo usuario"}</SheetTitle>
            <SheetDescription>
              {selected ? "Actualiza los datos del usuario." : "Ingresa los datos del nuevo usuario."}
            </SheetDescription>
          </SheetHeader>
          <form onSubmit={onSubmit} className="flex-1 flex flex-col justify-between overflow-y-auto">
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="firstName">Nombre *</Label>
                  <Input
                    id="firstName"
                    required
                    value={form.firstName}
                    onChange={(e) => setForm(f => ({ ...f, firstName: e.target.value }))}
                    placeholder="Juan"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="lastName">Apellido *</Label>
                  <Input
                    id="lastName"
                    required
                    value={form.lastName}
                    onChange={(e) => setForm(f => ({ ...f, lastName: e.target.value }))}
                    placeholder="Pérez"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))}
                  placeholder="usuario@ejemplo.com"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password">
                  Contraseña {selected && <span className="text-muted-foreground text-xs">(dejar vacío para no cambiar)</span>}
                </Label>
                <Input
                  id="password"
                  type="password"
                  required={!selected}
                  value={form.password}
                  onChange={(e) => setForm(f => ({ ...f, password: e.target.value }))}
                  placeholder={selected ? "••••••••" : "Contraseña segura"}
                />
              </div>
            </div>
            <SheetFooter className="p-6 border-t flex flex-row gap-3 justify-end">
              <Button type="button" variant="outline" onClick={closeSheet} disabled={isSubmitting}>
                Cancelar
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting
                  ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Guardando...</>
                  : selected ? "Guardar cambios" : "Crear usuario"}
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
                <h3 className="font-semibold">¿Eliminar usuario?</h3>
                <p className="text-sm text-muted-foreground">
                  Se eliminará a <strong>{deleteTarget.firstName} {deleteTarget.lastName}</strong>. Esta acción no se puede deshacer.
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