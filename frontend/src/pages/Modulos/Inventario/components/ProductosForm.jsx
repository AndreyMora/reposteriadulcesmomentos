import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const defaultForm = {
  nombre: "",
  descripcion: "",
  precio_venta: 0,
  recetaId: "",
};

export function ProductosForm({ product, recetas, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(defaultForm);

  useEffect(() => {
    if (product) {
      setFormData({
        nombre: product.nombre || "",
        descripcion: product.descripcion || "",
        precio_venta: product.precio_venta ?? 0,
        recetaId: product.receta?.id || "",
      });
    } else {
      setFormData(defaultForm);
    }
  }, [product]);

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
      nombre: formData.nombre,
      descripcion: formData.descripcion,
      precio_venta: Number(formData.precio_venta),
      recetaId: formData.recetaId,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl bg-white p-4 shadow-sm">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <Label>Nombre del producto</Label>
          <Input name="nombre" value={formData.nombre} onChange={handleChange} required />
        </div>
        <div>
          <Label>Precio de venta</Label>
          <Input
            name="precio_venta"
            type="number"
            value={formData.precio_venta}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <Label>Receta base</Label>
          <Select
            value={formData.recetaId}
            onValueChange={(value) => setFormData((prev) => ({ ...prev, recetaId: value }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecciona una receta" />
            </SelectTrigger>
            <SelectContent>
              {recetas.map((receta) => (
                <SelectItem key={receta.id} value={receta.id}>
                  {receta.nombre}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Descripción</Label>
          <Input name="descripcion" value={formData.descripcion} onChange={handleChange} required />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button type="submit">Guardar producto</Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
