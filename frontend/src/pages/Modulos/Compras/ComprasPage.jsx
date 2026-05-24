import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, AlertTriangle, ShoppingCart } from "lucide-react";
import { useCompras } from "@/hooks/useCompras";
import { useNavigate } from "react-router-dom";

function formatQ(amount) {
  return `Q ${Number(amount || 0).toFixed(2)}`;
}

function formatDate(dateStr) {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("es-GT");
}

const estadoVariant = {
  completada: "default",
  pendiente: "outline",
  cancelada: "destructive",
};

export function ComprasPage() {
  const { compras, isLoading, isError, error } = useCompras();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min" >
      {/* Header */}
      <div className="flex items-center justify-between m-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Compras</h1>
          <p className="text-sm text-muted-foreground">Historial de compras a proveedores.</p>
        </div>
        <Button onClick={() => navigate("/dashboard/compras/nueva")}>
          <Plus className="mr-2 h-4 w-4" />
          Nueva compra
        </Button>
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
            <p className="text-sm text-muted-foreground">
              {error?.message || "Error al cargar las compras."}
            </p>
          </div>
        ) : compras.length === 0 ? (
          <div className="flex flex-col items-center gap-3 p-12 text-center text-muted-foreground">
            <ShoppingCart className="h-8 w-8" />
            <p>No hay compras registradas.</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Fecha</TableHead>
                <TableHead>Proveedor</TableHead>
                <TableHead>Comprador</TableHead>
                <TableHead>Descripción</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {compras.map((compra) => (
                <TableRow key={compra.id}>
                  <TableCell className="text-muted-foreground">
                    {formatDate(compra.fecha)}
                  </TableCell>
                  <TableCell className="font-medium">
                    {compra.proveedor?.nombre || "—"}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {compra.user
                      ? `${compra.user.firstName} ${compra.user.lastName}`
                      : "—"}
                  </TableCell>
                  <TableCell className="max-w-[220px]">
                    <div className="flex flex-wrap gap-1">
                      {compra.detalleCompra?.map((d, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {d.insumo?.nombre} ×{d.cantidad}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">
                    {formatQ(compra.total)}
                  </TableCell>
                  <TableCell>
                    <Badge variant={estadoVariant[compra.estado] ?? "outline"}>
                      {compra.estado ?? "—"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
      </div>
    </div>
  );
}