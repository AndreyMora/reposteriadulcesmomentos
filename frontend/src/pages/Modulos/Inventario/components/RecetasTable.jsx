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

export function RecetasTable({ data, loading, onEdit, onDelete }) {
  if (loading) {
    return <div className="rounded-xl bg-white p-4">Cargando recetas...</div>;
  }

  if (data.length === 0) {
    return <div className="rounded-xl bg-white p-4">No hay recetas registradas.</div>;
  }

  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nombre</TableHead>
            <TableHead>Descripción</TableHead>
            <TableHead>Cantidad</TableHead>
            <TableHead>Insumos por unidad</TableHead>
            <TableHead>Total insumos</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((receta) => (
            <TableRow key={receta.id}>
              <TableCell>{receta.nombre}</TableCell>
              <TableCell>{receta.descripcion}</TableCell>
              <TableCell className="tabular-nums">{receta.cantidad ?? 1}</TableCell>
              <TableCell>
                {receta.insumos?.map((item) => {
                  const req = item.RecetaInsumo?.cantidadReq ?? 0;
                  const unit = item.RecetaInsumo?.unidadMedida ?? 0;
                  const tipo = item.RecetaInsumo?.tipoUnidad || 'g';
                  return (
                    <div key={item.id} className="text-sm text-muted-foreground">
                      {item.nombre} — {Number(req).toLocaleString('es-GT')} x {Number(unit).toLocaleString('es-GT')}{tipo}
                    </div>
                  );
                })}
              </TableCell>
              <TableCell>
                {receta.insumos?.map((item) => {
                  const req = item.RecetaInsumo?.cantidadReq ?? 0;
                  const unit = item.RecetaInsumo?.unidadMedida ?? 0;
                  const tipo = item.RecetaInsumo?.tipoUnidad || 'g';
                  const totalGramos = req * unit * (receta.cantidad ?? 1);
                  return (
                    <div key={item.id} className="text-sm text-muted-foreground tabular-nums">
                      {item.nombre} — {totalGramos.toLocaleString('es-GT')}{tipo}
                    </div>
                  );
                })}
              </TableCell>
              <TableCell className="flex justify-end gap-2">
                <Button size="sm" variant="outline" onClick={() => onEdit(receta)}>
                  <Edit3Icon className="size-4" />
                </Button>
                <Button size="sm" variant="destructive" onClick={() => onDelete(receta.id)}>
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
