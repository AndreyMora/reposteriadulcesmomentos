import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const defaultForm = {
  nombre: "",
  descripcion: "",
  cantidad: 1,
  insumos: [],
  insumoFilter: "",
};

export function RecetasForm({ recipe, insumos, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(defaultForm);

  useEffect(() => {
    if (recipe) {
      setFormData({
        nombre: recipe.nombre || "",
        descripcion: recipe.descripcion || "",
        cantidad: recipe.cantidad ?? 1,
        insumos:
          recipe.insumos?.map((item) => ({
            insumoId: item.id,
            nombre: item.nombre,
            tipoUnidad: item.tipoUnidad || item.RecetaInsumo?.tipoUnidad || "g",
            cantidadReq: item.RecetaInsumo?.cantidadReq ?? 0,
            unidadMedida: item.RecetaInsumo?.unidadMedida ?? 0,
            baseUnidadMedida: item.unidadMedida ?? item.RecetaInsumo?.unidadMedida ?? 0,
          })) || [],
        insumoFilter: "",
      });
    } else {
      setFormData(defaultForm);
    }
  }, [recipe]);

  const availableInsumos = useMemo(() => {
    const filter = formData.insumoFilter.toLowerCase();
    return insumos.filter(
      (item) =>
        !formData.insumos.some((selected) => selected.insumoId === item.id) &&
        (item.nombre.toLowerCase().includes(filter) || item.proveedor?.nombre?.toLowerCase().includes(filter)),
    );
  }, [formData.insumoFilter, formData.insumos, insumos]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleItemChange = (index, field, value) => {
    setFormData((prev) => {
      const next = [...prev.insumos];
      const item = next[index];
      const base = item.baseUnidadMedida;

      if (field === "cantidadReq" && base > 0) {
        next[index] = {
          ...item,
          cantidadReq: value,
          unidadMedida: (Number(value) * base).toFixed(2),
        };
      } else if (field === "unidadMedida" && base > 0) {
        next[index] = {
          ...item,
          unidadMedida: value,
          cantidadReq: value ? (Number(value) / base).toFixed(4) : "",
        };
      } else {
        next[index] = { ...item, [field]: value };
      }

      return { ...prev, insumos: next };
    });
  };

  const addInsumo = (insumo) => {
    setFormData((prev) => ({
      ...prev,
      insumos: [
        ...prev.insumos,
        { 
          insumoId: insumo.id, 
          nombre: insumo.nombre, 
          tipoUnidad: insumo.tipoUnidad || "g",
          cantidadReq: 1, 
          unidadMedida: insumo.unidadMedida || 0,
          baseUnidadMedida: insumo.unidadMedida || 0,
        },
      ],
      insumoFilter: "",
    }));
  };

  const removeInsumo = (index) => {
    setFormData((prev) => ({
      ...prev,
      insumos: prev.insumos.filter((_, idx) => idx !== index),
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      nombre: formData.nombre,
      descripcion: formData.descripcion,
      cantidad: Number(formData.cantidad),
      insumos: formData.insumos.map((item) => ({
        insumoId: item.insumoId,
        cantidadReq: Number(item.cantidadReq),
        unidadMedida: Number(item.unidadMedida),
        tipoUnidad: item.tipoUnidad,
      })),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl bg-white p-4 shadow-sm">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <Label>Nombre de receta</Label>
          <Input name="nombre" value={formData.nombre} onChange={handleChange} required />
        </div>
        <div>
          <Label>Descripción</Label>
          <Input name="descripcion" value={formData.descripcion} onChange={handleChange} required />
        </div>
        <div>
          <Label>Cantidad</Label>
          <Input
            name="cantidad"
            type="number"
            min="1"
            value={formData.cantidad}
            onChange={handleChange}
            placeholder="ej: 6"
            required
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <Label>Buscar insumos</Label>
          <Input
            name="insumoFilter"
            value={formData.insumoFilter}
            onChange={handleChange}
            placeholder="Filtrar insumos disponibles"
          />
        </div>
        <div>
          <Label>Agregar insumo</Label>
          <Select
            value=""
            onValueChange={(value) => {
              const selected = availableInsumos.find((insumo) => insumo.id === value);
              if (selected) {
                addInsumo(selected);
              }
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecciona un insumo" />
            </SelectTrigger>
            <SelectContent>
              {availableInsumos.map((item) => (
                <SelectItem key={item.id} value={item.id}>
                  {item.nombre}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {formData.insumos.length > 0 ? (
        <div className="space-y-3 rounded-xl border border-muted p-4">
          {formData.insumos.map((item, index) => (
            <div key={item.insumoId} className="grid gap-4 rounded-lg bg-muted/30 p-3 md:grid-cols-4">
              <div className="md:col-span-1">
                <Label>Insumo</Label>
                <div>{item.nombre} <span className="text-sm text-muted-foreground">({item.tipoUnidad})</span></div>
              </div>
              <div>
                <Label>Cantidad requerida</Label>
                <Input
                  type="number"
                  step="0.01"
                  value={item.cantidadReq}
                  onChange={(event) => handleItemChange(index, "cantidadReq", event.target.value)}
                  placeholder="ej: 1"
                  required
                />
              </div>
              <div>
                <Label>Cantidad en {item.tipoUnidad}</Label>
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  value={item.unidadMedida}
                  onChange={(event) => handleItemChange(index, "unidadMedida", event.target.value)}
                  placeholder="ej: 1000"
                  required
                />
              </div>
              <div className="flex items-end">
                <Button variant="destructive" type="button" onClick={() => removeInsumo(index)}>
                  Eliminar
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-muted p-4 text-sm text-muted-foreground">
          Agrega al menos un insumo para completar la receta.
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <Button type="submit">Guardar receta</Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
