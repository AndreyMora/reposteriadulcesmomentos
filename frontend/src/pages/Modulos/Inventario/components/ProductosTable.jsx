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

export function ProductosTable({ data, loading, onEdit, onDelete }) {
  if (loading) {
    return <div className="rounded-xl bg-white p-4">Cargando productos...</div>;
  }

  if (data.length === 0) {
    return <div className="rounded-xl bg-white p-4">No hay productos registrados.</div>;
  }

  return (
    <div className="overflow-hidden rounded-xl bg-background shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nombre</TableHead>
            <TableHead>Precio</TableHead>
            <TableHead>Cantidad</TableHead>
            <TableHead>Receta</TableHead>
            <TableHead>Categoría</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((producto) => (
            <TableRow key={producto.id}>
              <TableCell>{producto.nombre}</TableCell>
              <TableCell>{Number(producto.precio_venta).toLocaleString('es-GT', { style: 'currency', currency: 'GTQ' })}</TableCell>
              <TableCell className="tabular-nums">{producto.cantidad ?? 1}</TableCell>
              <TableCell>{producto.receta?.nombre || "-"}</TableCell>
              <TableCell>{producto.categoria?.nombre || "Sin categoría"}</TableCell>
              <TableCell className="flex justify-end gap-2">
                <Button size="sm" variant="outline" onClick={() => onEdit(producto)}>
                  <Edit3Icon className="size-4" />
                </Button>
                <Button size="sm" variant="destructive" onClick={() => onDelete(producto.id)}>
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
