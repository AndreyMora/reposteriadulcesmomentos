import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useFormPersist } from "@/hooks/useFormPersist";
import { AlertTriangle, AlertOctagon } from "lucide-react";

const STORAGE_KEY = "productosForm";

const defaultForm = {
  nombre: "",
  descripcion: "",
  precio_venta: 0,
  cantidad: 1,
  recetaId: "",
};

export function ProductosForm({ product, recetas, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(defaultForm);
  const persist = useFormPersist(STORAGE_KEY, formData, setFormData);

  const stockLimitInfo = useMemo(() => {
    if (!formData.recetaId) return null;
    const selectedReceta = recetas.find((r) => r.id === formData.recetaId);
    if (!selectedReceta || !selectedReceta.insumos || selectedReceta.insumos.length === 0) {
      return { maxLimit: Infinity, insumosShort: [] };
    }

    let maxLimit = Infinity;
    const insumosShort = [];

    selectedReceta.insumos.forEach((insumo) => {
      const cantidadReq = Number(insumo.RecetaInsumo?.cantidadReq ?? 0);
      const stockActual = Number(insumo.stockActual ?? 0);
      if (cantidadReq <= 0) return;

      const maxPossibleProducts = Math.floor(stockActual / cantidadReq);

      if (maxPossibleProducts < maxLimit) {
        maxLimit = maxPossibleProducts;
      }

      const neededForInput = Math.ceil(cantidadReq * Number(formData.cantidad || 0));
      if (stockActual < neededForInput) {
        insumosShort.push({
          nombre: insumo.nombre,
          stockActual,
          needed: neededForInput,
          unidad: insumo.tipoUnidad || "g"
        });
      }
    });

    return { maxLimit, insumosShort };
  }, [formData.recetaId, formData.cantidad, recetas]);

  useEffect(() => {
    if (product) {
      const data = {
        nombre: product.nombre || "",
        descripcion: product.descripcion || "",
        precio_venta: product.precio_venta ?? 0,
        cantidad: product.cantidad ?? 1,
        recetaId: product.receta?.id || "",
      };
      setFormData(data);
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  }, [product]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    persist((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sessionStorage.removeItem(STORAGE_KEY);
    onSubmit({
      nombre: formData.nombre,
      descripcion: formData.descripcion,
      precio_venta: Number(formData.precio_venta),
      cantidad: Number(formData.cantidad),
      recetaId: formData.recetaId,
    });
  };

  const handleCancel = () => {
    sessionStorage.removeItem(STORAGE_KEY);
    onCancel();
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
            onValueChange={(value) => persist((prev) => ({ ...prev, recetaId: value }))}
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
        <div>
          <Label>Cantidad a producir</Label>
          <Input
            name="cantidad"
            type="number"
            min="1"
            value={formData.cantidad}
            onChange={handleChange}
            placeholder="ej: 10"
            required
          />
        </div>
      </div>

      {stockLimitInfo && Number(formData.cantidad) > stockLimitInfo.maxLimit && (
        <div className={`p-4 rounded-lg border text-sm flex gap-3 items-start ${
          stockLimitInfo.maxLimit === 0 
            ? "bg-red-50 border-red-200 text-red-800" 
            : "bg-amber-50 border-amber-200 text-amber-800"
        }`}>
          {stockLimitInfo.maxLimit === 0 ? (
            <>
              <AlertOctagon className="h-5 w-5 shrink-0 text-red-600" />
              <div className="space-y-1">
                <p className="font-semibold text-red-900">Inventario insuficiente</p>
                <p className="text-xs">No hay insumos suficientes en stock para producir este producto.</p>
                <ul className="text-xs list-disc pl-4 mt-2 space-y-1">
                  {stockLimitInfo.insumosShort.map((ins, i) => (
                    <li key={i}>
                      <strong>{ins.nombre}</strong>: necesitas {ins.needed} {ins.unidad}, pero solo hay {ins.stockActual} en stock.
                    </li>
                  ))}
                </ul>
              </div>
            </>
          ) : (
            <>
              <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" />
              <div className="space-y-1">
                <p className="font-semibold text-amber-900">Límite de producción superado</p>
                <p className="text-xs">
                  Estás intentando crear <strong>{formData.cantidad}</strong> unidades, pero basándose en los insumos actuales en stock, solo se pueden producir un máximo de <strong>{stockLimitInfo.maxLimit}</strong> unidades.
                </p>
                <ul className="text-xs list-disc pl-4 mt-2 space-y-1">
                  {stockLimitInfo.insumosShort.map((ins, i) => (
                    <li key={i}>
                      <strong>{ins.nombre}</strong>: necesitas {ins.needed} {ins.unidad}, pero solo hay {ins.stockActual} en stock.
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <Button 
          type="submit" 
          disabled={stockLimitInfo && Number(formData.cantidad) > stockLimitInfo.maxLimit}
        >
          Guardar producto
        </Button>
        <Button type="button" variant="outline" onClick={handleCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
