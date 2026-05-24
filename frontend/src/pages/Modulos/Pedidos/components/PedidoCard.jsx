import { Badge } from "@/components/ui/badge";
import { Package, Calendar, User, ChevronRight } from "lucide-react";

const estadoConfig = {
  pendiente: { label: "Pendiente", variant: "outline" },
  aceptado: { label: "Aceptado", variant: "secondary" },
  "en progreso": { label: "En progreso", variant: "default" },
  "por entregar": { label: "Por entregar", variant: "default" },
  finalizado: { label: "Finalizado", variant: "outline" },
  canelado: { label: "Cancelado", variant: "destructive" },
};

export function PedidoCard({ pedido, onClick }) {
  const config = estadoConfig[pedido.estado] || estadoConfig.pendiente;
  const totalProductos = pedido.detallePedido?.length || 0;

  return (
    <button
      type="button"
      onClick={() => onClick(pedido)}
      className="group w-full text-left rounded-xl border bg-card p-5 shadow-sm transition-all hover:shadow-md hover:border-primary/30 hover:ring-1 hover:ring-primary/20"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="font-semibold text-base truncate">
              Pedido #{pedido.id?.slice(0, 8)}
            </h3>
            <Badge variant={config.variant}>{config.label}</Badge>
          </div>

          <div className="space-y-1.5 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <User className="size-3.5 shrink-0" />
              <span className="truncate">
                {pedido.cliente
                  ? `${pedido.cliente.nombre} ${pedido.cliente.apellido || ""}`
                  : pedido.clienteId || "Sin cliente"}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Package className="size-3.5 shrink-0" />
              <span>{totalProductos} producto{totalProductos !== 1 ? "s" : ""}</span>
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="size-3.5 shrink-0" />
              <span>
                {new Date(pedido.fechaEntrega).toLocaleDateString("es-GT", {
                  day: "numeric",
                  month: "short",
                })}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-1 shrink-0">
          <span className="text-lg font-bold tabular-nums">
            Q{Number(pedido.total).toFixed(2)}
          </span>
          <ChevronRight className="size-4 text-muted-foreground/50 group-hover:text-primary transition-colors" />
        </div>
      </div>
    </button>
  );
}
