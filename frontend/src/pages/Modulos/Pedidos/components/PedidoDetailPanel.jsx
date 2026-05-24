import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  X,
  ArrowLeft,
  CheckCircle2,
  PlayCircle,
  Ban,
  Package,
  User,
  Calendar,
  FileText,
  DollarSign,
} from "lucide-react";
import { pedidosService } from "@/lib/services/pedidosService";
import { toast } from "sonner";

const estadoConfig = {
  pendiente: { label: "Pendiente", color: "bg-yellow-100 text-yellow-800 border-yellow-200" },
  aceptado: { label: "Aceptado", color: "bg-blue-100 text-blue-800 border-blue-200" },
  "en progreso": { label: "En progreso", color: "bg-indigo-100 text-indigo-800 border-indigo-200" },
  "por entregar": { label: "Por entregar", color: "bg-purple-100 text-purple-800 border-purple-200" },
  finalizado: { label: "Finalizado", color: "bg-green-100 text-green-800 border-green-200" },
  canelado: { label: "Cancelado", color: "bg-red-100 text-red-800 border-red-200" },
};

const statusFlow = {
  pendiente: [
    { label: "Aprobar", next: "aceptado", icon: CheckCircle2, variant: "default" },
    { label: "Finalizar", next: "finalizado", icon: PlayCircle, variant: "outline" },
  ],
  aceptado: [
    { label: "Iniciar producción", next: "en progreso", icon: PlayCircle, variant: "default" },
    { label: "Finalizar", next: "finalizado", icon: CheckCircle2, variant: "outline" },
  ],
  "en progreso": [
    { label: "Finalizar", next: "finalizado", icon: CheckCircle2, variant: "default" },
  ],
};

export function PedidoDetailPanel({ pedido, onClose, onUpdate }) {
  const [updating, setUpdating] = useState(false);

  const config = estadoConfig[pedido.estado] || estadoConfig.pendiente;

  const handleStatusChange = async (newEstado) => {
    setUpdating(true);
    try {
      await pedidosService.update(pedido.id, { estado: newEstado });
      toast.success(`Pedido ${newEstado === "finalizado" ? "finalizado" : "actualizado a: " + (estadoConfig[newEstado]?.label || newEstado)}`);
      onUpdate();
    } catch (error) {
      toast.error(error.response?.data?.message || "Error al actualizar estado");
    } finally {
      setUpdating(false);
    }
  };

  const handleCancel = async () => {
    setUpdating(true);
    try {
      await pedidosService.update(pedido.id, { estado: "canelado" });
      toast.success("Pedido cancelado");
      onUpdate();
    } catch (error) {
      toast.error(error.response?.data?.message || "Error al cancelar pedido");
    } finally {
      setUpdating(false);
    }
  };

  const canCancel = pedido.estado !== "finalizado" && pedido.estado !== "canelado";
  const canChange = statusFlow[pedido.estado];

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl">
          {/* Header */}
          <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white px-6 py-4 rounded-t-2xl">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 hover:bg-muted rounded-lg transition-colors"
              >
                <ArrowLeft className="size-5" />
              </button>
              <div>
                <h2 className="text-lg font-semibold">Pedido #{pedido.id?.slice(0, 8)}</h2>
                <span className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${config.color}`}>
                  {config.label}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 hover:bg-muted rounded-lg transition-colors"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* Info general */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2.5 p-3 rounded-lg bg-muted/30">
                <User className="size-4 text-muted-foreground shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Cliente</p>
                  <p className="text-sm font-medium truncate">
                    {pedido.cliente
                      ? `${pedido.cliente.nombre} ${pedido.cliente.apellido || ""}`
                      : pedido.clienteId || "—"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-3 rounded-lg bg-muted/30">
                <DollarSign className="size-4 text-muted-foreground shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">Total</p>
                  <p className="text-sm font-bold">Q{Number(pedido.total).toFixed(2)}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-3 rounded-lg bg-muted/30">
                <Calendar className="size-4 text-muted-foreground shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">Pedido</p>
                  <p className="text-sm font-medium">
                    {new Date(pedido.fechaPedido).toLocaleDateString("es-GT")}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-3 rounded-lg bg-muted/30">
                <Calendar className="size-4 text-muted-foreground shrink-0" />
                <div>
                  <p className="text-xs text-muted-foreground">Entrega</p>
                  <p className="text-sm font-medium">
                    {new Date(pedido.fechaEntrega).toLocaleDateString("es-GT")}
                  </p>
                </div>
              </div>
            </div>

            {/* Notas */}
            {pedido.notas && (
              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-muted/30">
                <FileText className="size-4 text-muted-foreground shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground">Notas</p>
                  <p className="text-sm">{pedido.notas}</p>
                </div>
              </div>
            )}

            {/* Productos */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Package className="size-4" />
                <h3 className="font-semibold">Productos del pedido</h3>
              </div>

              <div className="divide-y rounded-lg border">
                <div className="grid grid-cols-12 gap-2 px-4 py-2 bg-muted/30 text-xs font-medium text-muted-foreground">
                  <div className="col-span-5">Producto</div>
                  <div className="col-span-2 text-center">Cantidad</div>
                  <div className="col-span-2 text-right">Precio</div>
                  <div className="col-span-3 text-right">Subtotal</div>
                </div>
                {pedido.detallePedido?.map((det, i) => (
                  <div key={i} className="grid grid-cols-12 gap-2 px-4 py-3 text-sm">
                    <div className="col-span-5 font-medium truncate">
                      {det.producto?.nombre || "Producto"}
                    </div>
                    <div className="col-span-2 text-center">{det.cantidad}</div>
                    <div className="col-span-2 text-right">
                      Q{Number(det.precioUnitario).toFixed(2)}
                    </div>
                    <div className="col-span-3 text-right font-semibold">
                      Q{Number(det.subTotal).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Acciones de estado */}
            <div className="flex flex-wrap items-center gap-3 border-t pt-4">
              {canChange?.map((action) => (
                <Button
                  key={action.next}
                  variant={action.variant}
                  size="sm"
                  disabled={updating}
                  onClick={() => handleStatusChange(action.next)}
                >
                  <action.icon className="size-4 mr-1.5" />
                  {action.label}
                </Button>
              ))}

              {canCancel && (
                <Button
                  variant="destructive"
                  size="sm"
                  disabled={updating}
                  onClick={handleCancel}
                  className="ml-auto"
                >
                  <Ban className="size-4 mr-1.5" />
                  Cancelar pedido
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
