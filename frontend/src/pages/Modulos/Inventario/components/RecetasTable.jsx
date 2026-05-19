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
            <TableHead>Insumos</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((receta) => (
            <TableRow key={receta.id}>
              <TableCell>{receta.nombre}</TableCell>
              <TableCell>{receta.descripcion}</TableCell>
              <TableCell>
                {receta.insumos?.map((item) => (
                  <div key={item.id} className="text-sm text-muted-foreground">
                    {item.nombre} — {item.RecetaInsumo?.cantidadReq} {item.RecetaInsumo?.unidadMedida}
                  </div>
                ))}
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
