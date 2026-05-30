import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CheckIcon, Edit3Icon, PlusIcon, Trash2Icon } from "lucide-react";

export function InsumosTable({ data, loading, onEdit, onDelete, onAddStock }) {
  const [addingStock, setAddingStock] = useState(null);
  const [addQuantity, setAddQuantity] = useState("");
  if (loading) {
    return <div className="rounded-xl bg-white p-4">Cargando insumos...</div>;
  }

  if (data.length === 0) {
    return <div className="rounded-xl bg-white p-4">No hay insumos registrados.</div>;
  }

  return (
    <div className="overflow-hidden rounded-xl bg-background shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nombre</TableHead>
            <TableHead>Stock actual</TableHead>
            <TableHead>Stock mínimo</TableHead>
            <TableHead>Unidad</TableHead>
            <TableHead>Cantidad total</TableHead>
            <TableHead>Costo unitario</TableHead>
            <TableHead>Costo total</TableHead>
            <TableHead>Proveedor</TableHead>
            <TableHead>Estado</TableHead>
            <TableHead className="text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((insumo) => {
            return (
              <TableRow key={insumo.id}>
                <TableCell>{insumo.nombre}</TableCell>
                <TableCell>
                  <div className="flex items-center justify-between gap-1">
                    <span className="min-w-[3ch] text-right tabular-nums">{insumo.stockActual}</span>
                    {addingStock === insumo.id ? (
                      <div className="flex items-center gap-1">
                        <Input
                          type="number"
                          min="1"
                          className="h-7 w-16"
                          value={addQuantity}
                          onChange={(e) => setAddQuantity(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && addQuantity) {
                              onAddStock(insumo.id, Number(addQuantity), insumo.stockActual);
                              setAddingStock(null);
                              setAddQuantity("");
                            }
                          }}
                          autoFocus
                        />
                        <Button
                          size="icon"
                          variant="ghost"
                          className="size-7 shrink-0"
                          disabled={!addQuantity}
                          onClick={() => {
                            onAddStock(insumo.id, Number(addQuantity), insumo.stockActual);
                            setAddingStock(null);
                            setAddQuantity("");
                          }}
                        >
                          <CheckIcon className="size-4 text-green-600" />
                        </Button>
                      </div>
                    ) : (
                      <Button
                        size="icon"
                        variant="outline"
                        className="size-7 shrink-0 text-muted-foreground hover:bg-muted"
                        onClick={() => {
                          setAddingStock(insumo.id);
                          setAddQuantity("");
                        }}
                      >
                        <PlusIcon className="size-4" />
                      </Button>
                    )}
                  </div>
                </TableCell>
                <TableCell>{insumo.stockMin}</TableCell>
                <TableCell>
                  {insumo.unidadMedida
                    ? `${Number(insumo.unidadMedida).toLocaleString('es-GT')}${insumo.tipoUnidad || 'g'}`
                    : "-"}
                </TableCell>
                <TableCell>
                  {(() => {
                    const total = (insumo.stockActual || 0) * (insumo.unidadMedida || 0);
                    return total
                      ? `${Number(total).toLocaleString('es-GT', { maximumFractionDigits: 0 })} ${insumo.tipoUnidad || 'g'}`
                      : "-";
                  })()}
                </TableCell>
                <TableCell>{insumo.costoRef ? Number(insumo.costoRef).toLocaleString('es-GT', { style: 'currency', currency: 'GTQ' }) : "-"}</TableCell>
                <TableCell>
                  {(() => {
                    const total = (insumo.stockActual || 0) * (insumo.costoRef || 0);
                    return total
                      ? Number(total).toLocaleString('es-GT', { style: 'currency', currency: 'GTQ' })
                      : "-";
                  })()}
                </TableCell>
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
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
