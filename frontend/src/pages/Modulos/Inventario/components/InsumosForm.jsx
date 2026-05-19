import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const defaultValues = {
  nombre: "",
  stockActual: 0,
  stockMin: 0,
  unidadMedida: 0,
  costoRef: 0,
  activo: true,
  proveedorId: "",
};

export function InsumosForm({ insumo, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(defaultValues);

  useEffect(() => {
    if (insumo) {
      setFormData({
        nombre: insumo.nombre || "",
        stockActual: insumo.stockActual ?? 0,
        stockMin: insumo.stockMin ?? 0,
        unidadMedida: insumo.unidadMedida ?? 0,
        costoRef: insumo.costoRef ?? 0,
        activo: insumo.activo ?? true,
        proveedorId: insumo.proveedorId || "",
      });
    } else {
      setFormData(defaultValues);
    }
  }, [insumo]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      ...formData,
      stockActual: Number(formData.stockActual),
      stockMin: Number(formData.stockMin),
      unidadMedida: Number(formData.unidadMedida),
      costoRef: Number(formData.costoRef),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl bg-white p-4 shadow-sm">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <Label>Nombre</Label>
          <Input name="nombre" value={formData.nombre} onChange={handleChange} required />
        </div>
        <div>
          <Label>Proveedor ID</Label>
          <Input
            name="proveedorId"
            value={formData.proveedorId}
            onChange={handleChange}
            placeholder="UUID del proveedor"
            required
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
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
        <div>
          <Label>Unidad de medida (gramos)</Label>
          <Input
            name="unidadMedida"
            type="number"
            min="0"
            step="0.01"
            value={formData.unidadMedida}
            onChange={handleChange}
            placeholder="1000"
            required
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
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
        <div className="flex items-end gap-3">
          <Label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="activo"
              checked={formData.activo}
              onChange={handleChange}
            />
            Activo
          </Label>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="submit">Guardar insumo</Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
