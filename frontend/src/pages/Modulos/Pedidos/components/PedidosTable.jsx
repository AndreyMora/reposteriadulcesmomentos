import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Edit3Icon, Trash2Icon } from "lucide-react";

const estadoStyles = {
  pendiente: "bg-yellow-100 text-yellow-800",
  aceptado: "bg-blue-100 text-blue-800",
  "en progreso": "bg-indigo-100 text-indigo-800",
  "por entregar": "bg-purple-100 text-purple-800",
  finalizado: "bg-green-100 text-green-800",
  canelado: "bg-red-100 text-red-800",
};

export function PedidosTable({ data, loading, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="rounded-xl bg-white p-4">Cargando pedidos...</div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="rounded-xl bg-white p-4">
        No hay pedidos registrados.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Cliente</TableHead>
            <TableHead>Fecha pedido</TableHead>
            <TableHead>Fecha entrega</TableHead>
            <TableHead>Total</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead>Notas</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((pedido) => (
            <TableRow key={pedido.id}>
              <TableCell>
                {pedido.cliente?.nombre
                  ? `${pedido.cliente.nombre} ${pedido.cliente.apellido || ""}`
                  : pedido.clienteId}
              </TableCell>
              <TableCell>
                {new Date(pedido.fechaPedido).toLocaleDateString("es-GT")}
              </TableCell>
              <TableCell>
                {new Date(pedido.fechaEntrega).toLocaleDateString("es-GT")}
              </TableCell>
              <TableCell className="font-bold">
                Q{Number(pedido.total).toFixed(2)}
              </TableCell>
              <TableCell>
                <span
                  className={`inline-block rounded-full px-2 py-1 text-xs font-medium ${
                    estadoStyles[pedido.estado] || "bg-gray-100 text-gray-800"
                  }`}
                >
                  {pedido.estado === "canelado" ? "Cancelado" : pedido.estado.charAt(0).toUpperCase() + pedido.estado.slice(1)}
                </span>
              </TableCell>
              <TableCell className="max-w-[150px] truncate">
                {pedido.notas || "-"}
              </TableCell>
              <TableCell className="flex justify-end gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onEdit(pedido)}
                >
                  <Edit3Icon className="size-4" />
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => onDelete(pedido.id)}
                >
                  <Trash2Icon className="size-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
