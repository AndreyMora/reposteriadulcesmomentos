import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { proveedoresService } from "@/lib/services/proveedoresService";

const defaultValues = {
  nombre: "",
  stockActual: 0,
  stockMin: 0,
  unidadMedida: 0,
  tipoUnidad: "g",
  costoRef: 0,
  activo: true,
  proveedorId: "",
};

const UNIT_OPTIONS = [
  { value: "ml", label: "Mililitros (ml)" },
  { value: "l", label: "Litros (l)" },
  { value: "lb", label: "Libras (lb)" },
  { value: "oz", label: "Onzas (oz)" },
  { value: "mg", label: "Miligramos (mg)" },
  { value: "g", label: "Gramos (g)" },
];

export function InsumosForm({ insumo, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(defaultValues);
  const [proveedores, setProveedores] = useState([]);
  const [loadingProveedores, setLoadingProveedores] = useState(false);

  // 🔥 CARGAR PROVEEDORES
  useEffect(() => {
    const fetchProveedores = async () => {
      try {
        setLoadingProveedores(true);
        const data = await proveedoresService.list();
        setProveedores(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error al cargar proveedores", error);
      } finally {
        setLoadingProveedores(false);
      }
    };

    fetchProveedores();
  }, []);

  // 🔥 EDIT MODE
  useEffect(() => {
    if (insumo) {
      setFormData({
        nombre: insumo.nombre || "",
        stockActual: insumo.stockActual ?? 0,
        stockMin: insumo.stockMin ?? 0,
        unidadMedida: insumo.unidadMedida ?? 0,
        tipoUnidad: insumo.tipoUnidad || "g",
        costoRef: insumo.costoRef ?? 0,
        activo: insumo.activo ?? true,
        proveedorId: insumo.proveedorId || insumo.proveedor?.id || "",
      });
    } else {
      setFormData(defaultValues);
    }
  }, [insumo]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSubmit({
      ...formData,
      proveedorId: formData.proveedorId || null,
      stockActual: Number(formData.stockActual),
      stockMin: Number(formData.stockMin),
      unidadMedida: Number(formData.unidadMedida),
      tipoUnidad: formData.tipoUnidad,
      costoRef: Number(formData.costoRef),
      activo: Boolean(formData.activo),
    });
  };

  return (
    <form className="space-y-4 rounded-xl bg-white p-4 shadow-sm" onSubmit={handleSubmit}>
      
      {/* NOMBRE + PROVEEDOR */}
      <div className="grid gap-4 md:grid-cols-2">

        <div>
          <Label>Nombre</Label>
          <Input
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <Label>Proveedor</Label>

          <Select
            value={formData.proveedorId}
            onValueChange={(value) =>
              setFormData((prev) => ({
                ...prev,
                proveedorId: value,
              }))
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar proveedor" />
            </SelectTrigger>

            <SelectContent>
              {loadingProveedores ? (
                <SelectItem value="loading" disabled>
                  Cargando...
                </SelectItem>
              ) : (
                proveedores.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.nombre}
                  </SelectItem>
                ))
              )}
            </SelectContent>
          </Select>
        </div>
      </div>

       {/* STOCK */}
       <div className="grid gap-4 md:grid-cols-2">

         <div>
           <Label>Stock actual</Label>
           <Input
             name="stockActual"
             type="number"
             value={formData.stockActual}
             onChange={handleChange}
             required
           />
         </div>

         <div>
           <Label>Stock mínimo</Label>
           <Input
             name="stockMin"
             type="number"
             value={formData.stockMin}
             onChange={handleChange}
             required
           />
         </div>
       </div>

       {/* UNIDAD DE MEDIDA */}
       <div className="grid gap-4 md:grid-cols-2">

         <div>
           <Label>Cantidad en unidad</Label>
           <Input
             name="unidadMedida"
             type="number"
             step="0.01"
             value={formData.unidadMedida}
             onChange={handleChange}
             placeholder="ej: 1000"
             required
           />
         </div>

         <div>
           <Label>Tipo de unidad</Label>
           <Select
             value={formData.tipoUnidad}
             onValueChange={(value) =>
               setFormData((prev) => ({
                 ...prev,
                 tipoUnidad: value,
               }))
             }
           >
             <SelectTrigger>
               <SelectValue placeholder="Seleccionar unidad" />
             </SelectTrigger>

             <SelectContent>
               {UNIT_OPTIONS.map((unit) => (
                 <SelectItem key={unit.value} value={unit.value}>
                   {unit.label}
                 </SelectItem>
               ))}
             </SelectContent>
           </Select>
         </div>
       </div>

      {/* COSTO */}
      <div>
        <Label>Costo de referencia</Label>
        <Input
          name="costoRef"
          type="number"
          value={formData.costoRef}
          onChange={handleChange}
          required
        />
      </div>

      {/* BOTONES */}
      <div className="flex gap-2">
        <Button type="submit">Guardar insumo</Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}