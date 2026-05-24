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
import { Plus, Search, PackageOpen, AlertTriangle } from "lucide-react";
import { usePedidos } from "@/hooks/usePedidos";
import { PedidosForm } from "./Pedidos/components/PedidosForm";
import { PedidoDetailPanel } from "./Pedidos/components/PedidoDetailPanel";

const estadoBadgeVariant = {
  pendiente: "outline",
  en_proceso: "secondary",
  entregado: "default",
  cancelado: "destructive",
};

function formatQ(amount) {
  return `Q ${Number(amount || 0).toFixed(2)}`;
}

function formatDate(dateStr) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("es-GT");
}

export function PedidosPage() {
  const {
    filtered,
    isLoading,
    isError,
    search,
    setSearch,
    selected,
    setSelected,
    showForm,
    editing,
    setEditing,
    setShowForm,
    handleSubmit,
    handleUpdate,
    isSubmitting,
    openCreate,
    openEdit,
  } = usePedidos();

  if (showForm) {
    return (
      <div className="flex flex-col gap-6 p-6">
        <PedidosForm
          pedido={editing}
          onSubmit={editing ? (data) => handleUpdate(editing.id, data) : handleSubmit}
          onCancel={() => { setShowForm(false); setEditing(null); }}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min" >
      {/* Header */}
      <div className="flex items-center justify-between m-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Pedidos</h1>
          <p className="text-sm text-muted-foreground">Gestión de pedidos de clientes.</p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="mr-2 h-4 w-4" />
          Nuevo pedido
        </Button>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 m-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Buscar por cliente o estado..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span className="text-sm text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? "pedido" : "pedidos"}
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
            <p className="text-sm text-muted-foreground">Error al cargar los pedidos.</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-3 p-12 text-center text-muted-foreground">
            <PackageOpen className="h-8 w-8" />
            <p>{search ? "No se encontraron pedidos." : "No hay pedidos registrados."}</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cliente</TableHead>
                <TableHead>Fecha pedido</TableHead>
                <TableHead>Fecha entrega</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((pedido) => (
                <TableRow key={pedido.id} className="cursor-pointer" onClick={() => setSelected(pedido)}>
                  <TableCell className="font-medium">
                    {pedido.cliente
                      ? `${pedido.cliente.nombre} ${pedido.cliente.apellido}`
                      : "—"}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {formatDate(pedido.fechaPedido)}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {formatDate(pedido.fechaEntrega)}
                  </TableCell>
                  <TableCell className="font-medium">
                    {formatQ(pedido.total)}
                  </TableCell>
                  <TableCell>
                    <Badge variant={estadoBadgeVariant[pedido.estado] ?? "outline"}>
                      {pedido.estado ?? "—"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                    <Button variant="ghost" size="sm" onClick={() => openEdit(pedido)}>
                      Editar
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      {/* Detail panel */}
      {selected && (
        <PedidoDetailPanel
          pedido={selected}
          onClose={() => setSelected(null)}
          onUpdate={() => { setSelected(null); }}
        />
      )}
      </div>
    </div>
  );
}
