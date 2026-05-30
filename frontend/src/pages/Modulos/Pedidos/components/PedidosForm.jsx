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
import { clientesService } from "@/lib/services/clientesService";
import { productosService } from "@/lib/services/productosService";
import { Trash2Icon, PlusIcon, Lock, LockOpen } from "lucide-react";

const defaultValues = {
  clienteId: "",
  fechaPedido: "",
  fechaEntrega: "",
  estado: "pendiente",
  notas: "",
  detalles: [],
};

export function PedidosForm({ pedido, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(defaultValues);
  const [clientes, setClientes] = useState([]);
  const [productos, setProductos] = useState([]);
  const [loadingClientes, setLoadingClientes] = useState(false);
  const [loadingProductos, setLoadingProductos] = useState(false);
  const [productoFilter, setProductoFilter] = useState("");
  const [customPrices, setCustomPrices] = useState(new Set());

  const toggleCustomPrice = (index) => {
    setCustomPrices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  useEffect(() => {
    const fetchClientes = async () => {
      try {
        setLoadingClientes(true);
        const data = await clientesService.list();
        setClientes(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error al cargar clientes", error);
      } finally {
        setLoadingClientes(false);
      }
    };

    const fetchProductos = async () => {
      try {
        setLoadingProductos(true);
        const data = await productosService.list();
        setProductos(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error al cargar productos", error);
      } finally {
        setLoadingProductos(false);
      }
    };

    fetchClientes();
    fetchProductos();
  }, []);

  useEffect(() => {
    if (pedido) {
      setFormData({
        clienteId: pedido.clienteId || pedido.cliente?.id || "",
        fechaPedido: pedido.fechaPedido
          ? new Date(pedido.fechaPedido).toISOString().slice(0, 16)
          : "",
        fechaEntrega: pedido.fechaEntrega
          ? new Date(pedido.fechaEntrega).toISOString().slice(0, 16)
          : "",
        estado: pedido.estado || "pendiente",
        notas: pedido.notas || "",
        detalles: (pedido.detallePedido || []).map((d) => ({
          productoId: d.productoId || d.producto?.id || "",
          nombre: d.producto?.nombre || "",
          cantidad: d.cantidad ?? 0,
          precioUnitario: d.precioUnitario ?? 0,
          subTotal: d.subTotal ?? 0,
        })),
      });
    } else {
      setFormData(defaultValues);
    }
  }, [pedido]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddProducto = (productoId) => {
    if (!productoId) return;
    const producto = productos.find((p) => p.id === productoId);
    if (!producto) return;
    if (formData.detalles.some((d) => d.productoId === productoId)) return;

    setFormData((prev) => ({
      ...prev,
      detalles: [
        ...prev.detalles,
        {
          productoId: producto.id,
          nombre: producto.nombre,
          cantidad: 1,
          precioUnitario: Number(producto.precio_venta) || 0,
          subTotal: Number(producto.precio_venta) || 0,
        },
      ],
    }));
    setProductoFilter("");
  };

  const handleDetalleChange = (index, field, value) => {
    setFormData((prev) => {
      const detalles = [...prev.detalles];
      detalles[index] = { ...detalles[index], [field]: value };
      const cantidad = Number(detalles[index].cantidad) || 0;
      const precio = Number(detalles[index].precioUnitario) || 0;
      detalles[index].subTotal = cantidad * precio;
      return { ...prev, detalles };
    });
  };

  const handleRemoveDetalle = (index) => {
    setFormData((prev) => ({
      ...prev,
      detalles: prev.detalles.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      clienteId: formData.clienteId || null,
      fechaPedido: formData.fechaPedido
        ? new Date(formData.fechaPedido).toISOString()
        : null,
      fechaEntrega: formData.fechaEntrega
        ? new Date(formData.fechaEntrega).toISOString()
        : null,
      estado: formData.estado,
      notas: formData.notas || null,
      detalles: formData.detalles.map((d) => ({
        productoId: d.productoId,
        cantidad: Number(d.cantidad),
        precioUnitario: Number(d.precioUnitario),
      })),
    });
  };

  const total = formData.detalles.reduce(
    (sum, d) => sum + (Number(d.subTotal) || 0),
    0,
  );

  const filteredProductos = productos.filter((p) =>
    p.nombre.toLowerCase().includes(productoFilter.toLowerCase()),
  );

  return (
    <form className="space-y-6 rounded-xl bg-white p-4 shadow-sm" onSubmit={handleSubmit}>
      <h2 className="text-lg font-semibold">
        {pedido ? "Editar pedido" : "Nuevo pedido"}
      </h2>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <Label>Cliente</Label>
          <Select
            value={formData.clienteId}
            onValueChange={(value) =>
              setFormData((prev) => ({ ...prev, clienteId: value }))
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar cliente" />
            </SelectTrigger>
            <SelectContent>
              {loadingClientes ? (
                <SelectItem value="loading" disabled>
                  Cargando...
                </SelectItem>
              ) : (
                clientes.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.nombre} {c.apellido}
                  </SelectItem>
                ))
              )}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label>Estado</Label>
          <Select
            value={formData.estado}
            onValueChange={(value) =>
              setFormData((prev) => ({ ...prev, estado: value }))
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pendiente">Pendiente</SelectItem>
              <SelectItem value="aceptado">Aceptado</SelectItem>
              <SelectItem value="en progreso">En progreso</SelectItem>
              <SelectItem value="por entregar">Por entregar</SelectItem>
              <SelectItem value="finalizado">Finalizado</SelectItem>
              <SelectItem value="canelado">Cancelado</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label>Fecha del pedido</Label>
          <Input
            name="fechaPedido"
            type="datetime-local"
            value={formData.fechaPedido}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <Label>Fecha de entrega</Label>
          <Input
            name="fechaEntrega"
            type="datetime-local"
            value={formData.fechaEntrega}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div>
        <Label>Notas</Label>
        <Input
          name="notas"
          value={formData.notas}
          onChange={handleChange}
          placeholder="Notas opcionales del pedido"
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Productos del pedido</Label>
          <div className="flex gap-2">
            <Input
              placeholder="Buscar producto..."
              value={productoFilter}
              onChange={(e) => setProductoFilter(e.target.value)}
              className="min-w-[200px]"
            />
            <Select onValueChange={handleAddProducto}>
              <SelectTrigger>
                <SelectValue placeholder="Agregar producto" />
              </SelectTrigger>
              <SelectContent>
                {loadingProductos ? (
                  <SelectItem value="loading" disabled>
                    Cargando...
                  </SelectItem>
                ) : (
                  filteredProductos.map((p) => (
                    <SelectItem key={p.id} value={p.id}>
                      {p.nombre} - Q{Number(p.precio_venta).toFixed(2)}
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
          </div>
        </div>

        {formData.detalles.length === 0 && (
          <p className="text-sm text-muted-foreground">
            No hay productos agregados.
          </p>
        )}

        {formData.detalles.map((detalle, index) => {
          const isCustom = customPrices.has(index);
          return (
            <div
              key={index}
              className="grid grid-cols-12 gap-2 items-end rounded-lg border p-3"
            >
              <div className="col-span-4">
                <Label className="text-xs">Producto</Label>
                <p className="text-sm font-medium">{detalle.nombre}</p>
              </div>
              <div className="col-span-2">
                <Label className="text-xs">Cantidad</Label>
                <Input
                  type="number"
                  min="1"
                  value={detalle.cantidad}
                  onChange={(e) =>
                    handleDetalleChange(index, "cantidad", e.target.value)
                  }
                />
              </div>
              <div className="col-span-2">
                <Label className="text-xs">Precio unitario</Label>
                <div className="flex gap-1">
                  <Input
                    type="number"
                    min="0"
                    step="0.01"
                    value={detalle.precioUnitario}
                    disabled={!isCustom}
                    onChange={(e) =>
                      handleDetalleChange(index, "precioUnitario", e.target.value)
                    }
                    className={!isCustom ? "opacity-60" : ""}
                  />
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    onClick={() => toggleCustomPrice(index)}
                    className="size-10 shrink-0"
                    title={isCustom ? "Usar precio estándar" : "Precio personalizado"}
                  >
                    {isCustom ? <LockOpen className="size-4" /> : <Lock className="size-4" />}
                  </Button>
                </div>
              </div>
              <div className="col-span-3">
                <Label className="text-xs">Subtotal</Label>
                <p className="text-sm font-semibold pt-2">
                  Q{Number(detalle.subTotal).toFixed(2)}
                </p>
              </div>
              <div className="col-span-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRemoveDetalle(index)}
                >
                  <Trash2Icon className="size-4 text-destructive" />
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between border-t pt-4">
        <p className="text-lg font-bold">Total: Q{total.toFixed(2)}</p>
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancelar
          </Button>
          <Button type="submit">
            {pedido ? "Actualizar pedido" : "Guardar pedido"}
          </Button>
        </div>
      </div>
    </form>
  );
}
