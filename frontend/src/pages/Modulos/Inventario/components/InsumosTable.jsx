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

export function InsumosTable({ data, loading, onEdit, onDelete }) {
  if (loading) {
    return <div className="rounded-xl bg-white p-4">Cargando insumos...</div>;
  }

  if (data.length === 0) {
    return <div className="rounded-xl bg-white p-4">No hay insumos registrados.</div>;
  }

  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nombre</TableHead>
            <TableHead>Stock actual</TableHead>
            <TableHead>Stock mínimo</TableHead>
            <TableHead>Unidad</TableHead>
            <TableHead>Costo</TableHead>
            <TableHead>Proveedor</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((insumo) => (
            <TableRow key={insumo.id}>
              <TableCell>{insumo.nombre}</TableCell>
              <TableCell>{insumo.stockActual}</TableCell>
              <TableCell>{insumo.stockMin}</TableCell>
              <TableCell>{insumo.unidadMedida ? `${insumo.unidadMedida} g` : "-"}</TableCell>
              <TableCell>{insumo.costoRef}</TableCell>
              <TableCell>{insumo.proveedor?.nombre || insumo.proveedorId}</TableCell>
              <TableCell>{insumo.activo ? "Activo" : "Inactivo"}</TableCell>
              <TableCell className="flex justify-end gap-2">
                <Button size="sm" variant="outline" onClick={() => onEdit(insumo)}>
                  <Edit3Icon className="size-4" />
                </Button>
                <Button size="sm" variant="destructive" onClick={() => onDelete(insumo.id)}>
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
