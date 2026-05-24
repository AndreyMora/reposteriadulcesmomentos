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

    export function ProveedoresTable({ data, loading, onEdit, onDelete }) {
    if (loading) {
        return (
        <div className="rounded-xl bg-white p-4">
            Cargando proveedores...
        </div>
        );
    }

    if (!data || data.length === 0) {
        return (
        <div className="rounded-xl bg-white p-4">
            No hay proveedores registrados.
        </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-xl bg-white shadow-sm">
        <Table>
            <TableHeader>
            <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Contacto</TableHead>
                <TableHead>Teléfono</TableHead>
                <TableHead>Correo</TableHead>
                <TableHead>Dirección</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
            </TableHeader>

            <TableBody>
            {data.map((proveedor) => (
                <TableRow key={proveedor.id}>
                <TableCell>{proveedor.nombre}</TableCell>
                <TableCell>{proveedor.contacto}</TableCell>
                <TableCell>{proveedor.telefono || "-"}</TableCell>
                <TableCell>{proveedor.correo || "-"}</TableCell>
                <TableCell>{proveedor.direccion || "-"}</TableCell>

                <TableCell className="flex justify-end gap-2">
                    <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onEdit(proveedor)}
                    >
                    <Edit3Icon className="size-4" />
                    </Button>

                    <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => onDelete(proveedor.id)}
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