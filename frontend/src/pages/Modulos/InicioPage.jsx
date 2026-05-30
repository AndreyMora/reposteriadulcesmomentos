import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar,
} from "recharts";
import {
  TrendingUp,
  ShoppingBag,
  Users,
  AlertTriangle,
  ArrowUpRight,
  PlusCircle,
  Truck,
  DollarSign,
  Loader2,
  Calendar,
  CheckCircle2,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

// Servicios de API
import { clientesService } from "@/lib/services/clientesService";
import { pedidosService } from "@/lib/services/pedidosService";
import { insumosService } from "@/lib/services/insumosService";
import { ventasService } from "@/lib/services/ventasService";

// Helper para formatear en Quetzales
const formatQ = (amount) => `Q ${Number(amount || 0).toFixed(2)}`;

// Formateador de Fecha Local
const formatDate = (dateStr) => {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("es-GT", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const estadoPedidoBadge = {
  pendiente: "outline",
  aceptado: "secondary",
  "en progreso": "default",
  "por entregar": "warning",
  finalizado: "success",
  cancelado: "destructive",
};

const COLORS = ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#3b82f6", "#8b5cf6"];

export function InicioPage() {
  // ── Queries para cargar datos en paralelo ──────────────────────────────────
  const { data: ventas = [], isLoading: isLoadingVentas } = useQuery({
    queryKey: ["ventas"],
    queryFn: ventasService.list,
  });

  const { data: pedidos = [], isLoading: isLoadingPedidos } = useQuery({
    queryKey: ["pedidos"],
    queryFn: pedidosService.list,
  });

  const { data: insumos = [], isLoading: isLoadingInsumos } = useQuery({
    queryKey: ["insumos"],
    queryFn: () => insumosService.list(),
  });

  const { data: clientes = [], isLoading: isLoadingClientes } = useQuery({
    queryKey: ["clientes"],
    queryFn: clientesService.list,
  });

  const isLoading = isLoadingVentas || isLoadingPedidos || isLoadingInsumos || isLoadingClientes;

  // ── Cálculos de KPIs ───────────────────────────────────────────────────────
  const { totalVentas, totalPedidosActivos, totalClientes, insumosCriticos } = React.useMemo(() => {
    const totalV = ventas.reduce((acc, v) => acc + Number(v.total || 0), 0);
    const activosP = pedidos.filter(
      (p) => p.estado !== "finalizado" && p.estado !== "cancelado" && p.estado !== "finalizada"
    ).length;
    const totalC = clientes.length;
    const criticosI = insumos.filter(
      (i) => i.activo && Number(i.stockActual) <= Number(i.stockMin)
    );

    return {
      totalVentas: totalV,
      totalPedidosActivos: activosP,
      totalClientes: totalC,
      insumosCriticos: criticosI,
    };
  }, [ventas, pedidos, clientes, insumos]);

  // ── Agrupamiento para el Gráfico de Tendencia de Ventas (Últimos 10 días) ─────
  const salesTrendData = React.useMemo(() => {
    const groups = {};
    ventas.forEach((v) => {
      const dateObj = new Date(v.fecha || v.createdAt);
      const label = dateObj.toLocaleDateString("es-GT", { day: "2-digit", month: "2-digit" });
      groups[label] = (groups[label] || 0) + Number(v.total || 0);
    });

    const chartData = Object.entries(groups).map(([date, total]) => ({
      date,
      total: Math.round(total * 100) / 100,
    }));

    // Ordenar de más antiguo a más reciente
    return chartData.reverse().slice(-10);
  }, [ventas]);

  // ── Distribución de Pedidos por Estado (PieChart) ──────────────────────────
  const orderStatusData = React.useMemo(() => {
    const counts = {};
    pedidos.forEach((p) => {
      const est = p.estado || "pendiente";
      counts[est] = (counts[est] || 0) + 1;
    });

    return Object.entries(counts).map(([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value,
    }));
  }, [pedidos]);

  // ── Ventas Recientes y Próximas Entregas ────────────────────────────────────
  const recentSales = React.useMemo(() => ventas.slice(0, 5), [ventas]);

  const upcomingDeliveries = React.useMemo(() => {
    return pedidos
      .filter((p) => p.estado !== "finalizado" && p.estado !== "cancelado" && p.estado !== "finalizada")
      .sort((a, b) => new Date(a.fechaEntrega) - new Date(b.fechaEntrega))
      .slice(0, 5);
  }, [pedidos]);

  if (isLoading) {
    return (
      <div className="flex flex-col gap-6 p-6">
        <div>
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-72" />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-28 w-full rounded-xl" />
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <Skeleton className="h-80 md:col-span-2 rounded-xl" />
          <Skeleton className="h-80 rounded-xl" />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Skeleton className="h-96 rounded-xl" />
          <Skeleton className="h-96 rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 p-6 bg-slate-50/50 dark:bg-zinc-950/20 min-h-screen">
      {/* Header */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-zinc-50">Inicio</h1>
          <p className="text-sm text-slate-500 dark:text-zinc-400">
            Resumen general del negocio y métricas clave de Dulces Momentos.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button asChild size="sm">
            <Link to="/dashboard/ventas">
              <PlusCircle className="mr-2 h-4 w-4" />
              Nueva venta
            </Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link to="/dashboard/pedidos">
              <Truck className="mr-2 h-4 w-4" />
              Ver pedidos
            </Link>
          </Button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Total Sales */}
        <Card className="shadow-sm border-slate-200/60 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/60 backdrop-blur-md">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-500 dark:text-zinc-400">Ingresos Totales</CardTitle>
            <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <DollarSign className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 dark:text-zinc-50">{formatQ(totalVentas)}</div>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-1 font-medium">
              <TrendingUp className="h-3 w-3" />
              Historial completo
            </p>
          </CardContent>
        </Card>

        {/* Active Orders */}
        <Card className="shadow-sm border-slate-200/60 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/60 backdrop-blur-md">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-500 dark:text-zinc-400">Pedidos Activos</CardTitle>
            <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              <Truck className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 dark:text-zinc-50">{totalPedidosActivos}</div>
            <p className="text-xs text-slate-400 dark:text-zinc-500 mt-1">En preparación o listos</p>
          </CardContent>
        </Card>

        {/* Total Customers */}
        <Card className="shadow-sm border-slate-200/60 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/60 backdrop-blur-md">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-500 dark:text-zinc-400">Clientes</CardTitle>
            <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400">
              <Users className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 dark:text-zinc-50">{totalClientes}</div>
            <p className="text-xs text-slate-400 dark:text-zinc-500 mt-1">Clientes registrados</p>
          </CardContent>
        </Card>

        {/* Critical Low Stock */}
        <Card className={`shadow-sm border-slate-200/60 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/60 backdrop-blur-md ${insumosCriticos.length > 0 ? "ring-1 ring-amber-500/30" : ""}`}>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-500 dark:text-zinc-400">Stock Crítico</CardTitle>
            <div className={`p-2 rounded-lg ${insumosCriticos.length > 0 ? "bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400" : "bg-slate-50 dark:bg-zinc-800 text-slate-400 dark:text-zinc-500"}`}>
              <AlertTriangle className={`h-4 w-4 ${insumosCriticos.length > 0 ? "animate-pulse" : ""}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${insumosCriticos.length > 0 ? "text-amber-600 dark:text-amber-400" : "text-slate-900 dark:text-zinc-50"}`}>
              {insumosCriticos.length}
            </div>
            <p className="text-xs text-slate-400 dark:text-zinc-500 mt-1">
              {insumosCriticos.length > 0 ? "Insumos bajo stock mínimo" : "Inventario al día"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Critical Stock Alert Banner */}
      {insumosCriticos.length > 0 && (
        <Card className="border-amber-500/20 bg-amber-500/5 dark:bg-amber-500/5 backdrop-blur-sm shadow-sm overflow-hidden transition-all hover:shadow-md">
          <CardHeader className="flex flex-row items-start gap-4 pb-2 space-y-0">
            <div className="p-3 bg-amber-100 dark:bg-amber-500/20 rounded-xl text-amber-700 dark:text-amber-400 mt-0.5">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <CardTitle className="text-lg font-bold text-amber-900 dark:text-amber-300">
                ¡Atención! Insumos Críticos Detectados
              </CardTitle>
              <CardDescription className="text-sm text-amber-700/80 dark:text-amber-400/80 mt-1">
                Los siguientes insumos de panadería/repostería se encuentran en niveles iguales o menores al mínimo establecido. Regístrese una compra de insumos para reabastecer stock.
              </CardDescription>
            </div>
            <Button asChild size="sm" variant="outline" className="border-amber-500/30 hover:bg-amber-500/10 text-amber-900 dark:text-amber-200">
              <Link to="/dashboard/compras/nueva">Comprar Insumos</Link>
            </Button>
          </CardHeader>
          <CardContent className="pt-2 px-6">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-amber-500/10">
                    <TableHead className="text-amber-800/80 dark:text-amber-300/80 font-bold">Insumo</TableHead>
                    <TableHead className="text-amber-800/80 dark:text-amber-300/80 font-bold">Stock Actual</TableHead>
                    <TableHead className="text-amber-800/80 dark:text-amber-300/80 font-bold">Stock Mínimo</TableHead>
                    <TableHead className="text-amber-800/80 dark:text-amber-300/80 font-bold">Unidad</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {insumosCriticos.slice(0, 5).map((insumo) => (
                    <TableRow key={insumo.id} className="border-amber-500/10 hover:bg-amber-500/10/30">
                      <TableCell className="font-semibold text-amber-950 dark:text-amber-100">{insumo.nombre}</TableCell>
                      <TableCell className="text-rose-600 dark:text-rose-400 font-extrabold">{insumo.stockActual}</TableCell>
                      <TableCell className="text-amber-900 dark:text-amber-200 font-medium">{insumo.stockMin}</TableCell>
                      <TableCell className="text-amber-800 dark:text-amber-300">{insumo.unidadMedida || "unidades"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recharts Analytics Charts Section */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Daily Sales Trend Chart (Col span 2) */}
        <Card className="md:col-span-2 shadow-sm border-slate-200/60 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/60 backdrop-blur-md">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-slate-800 dark:text-zinc-100">Tendencia de Ventas</CardTitle>
            <CardDescription className="text-xs text-slate-400 dark:text-zinc-500">
              Evolución acumulada de ventas en los últimos días activos.
            </CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            {salesTrendData.length === 0 ? (
              <div className="flex h-full items-center justify-center text-sm text-slate-400 dark:text-zinc-500">
                No hay suficientes ventas registradas para graficar tendencias.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={salesTrendData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-zinc-800/85" />
                  <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `Q${v}`} />
                  <Tooltip
                    formatter={(value) => [formatQ(value), "Ventas"]}
                    contentStyle={{
                      backgroundColor: "rgba(255, 255, 255, 0.95)",
                      borderRadius: "12px",
                      border: "1px solid #cbd5e1",
                      fontSize: "12px",
                      color: "#1e293b",
                    }}
                  />
                  <Area type="monotone" dataKey="total" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Orders Status Distribution (Col span 1) */}
        <Card className="shadow-sm border-slate-200/60 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/60 backdrop-blur-md">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-slate-800 dark:text-zinc-100">Estado de Pedidos</CardTitle>
            <CardDescription className="text-xs text-slate-400 dark:text-zinc-500">
              Distribución de todos los pedidos ingresados.
            </CardDescription>
          </CardHeader>
          <CardContent className="h-72 flex flex-col justify-between">
            {orderStatusData.length === 0 ? (
              <div className="flex h-full items-center justify-center text-sm text-slate-400 dark:text-zinc-500">
                No hay pedidos registrados.
              </div>
            ) : (
              <>
                <div className="h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={orderStatusData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={75}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {orderStatusData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => [value, "Pedidos"]} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 justify-center text-[11px] text-slate-500 dark:text-zinc-400 font-medium">
                  {orderStatusData.map((entry, index) => (
                    <span key={entry.name} className="flex items-center gap-1">
                      <span
                        className="inline-block w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      {entry.name} ({entry.value})
                    </span>
                  ))}
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Activity Sections: Recent Sales & Upcoming Deliveries */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent Sales Activity */}
        <Card className="shadow-sm border-slate-200/60 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/60 backdrop-blur-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg font-bold text-slate-800 dark:text-zinc-100">Últimas Ventas</CardTitle>
              <CardDescription className="text-xs text-slate-400 dark:text-zinc-500">
                Resumen de cobros recientes en la pastelería.
              </CardDescription>
            </div>
            <Button asChild size="sm" variant="ghost" className="text-xs text-slate-500">
              <Link to="/dashboard/ventas" className="flex items-center">
                Ir a Ventas
                <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentSales.length === 0 ? (
              <div className="text-center py-8 text-sm text-slate-400 dark:text-zinc-500">
                No hay ventas registradas en el sistema.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Cliente</TableHead>
                      <TableHead>Fecha</TableHead>
                      <TableHead>Pago</TableHead>
                      <TableHead className="text-right">Monto</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentSales.map((sale) => {
                      const clienteName = sale.cliente
                        ? `${sale.cliente.nombre} ${sale.cliente.apellido}`
                        : "Consumidor Final";
                      const metodoPago = sale.pagoVentas?.[0]?.metodo?.nombre || "Efectivo";

                      return (
                        <TableRow key={sale.id} className="hover:bg-slate-50/50 dark:hover:bg-zinc-800/40">
                          <TableCell className="font-semibold text-slate-900 dark:text-zinc-100 text-sm">
                            {clienteName}
                          </TableCell>
                          <TableCell className="text-slate-400 dark:text-zinc-500 text-xs">
                            {formatDate(sale.fecha || sale.createdAt)}
                          </TableCell>
                          <TableCell className="text-slate-500 dark:text-zinc-400 text-xs">
                            <Badge variant="outline" className="text-[10px]">
                              {metodoPago}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right font-bold text-slate-900 dark:text-zinc-50 text-sm">
                            {formatQ(sale.total)}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Upcoming Deliveries Activity */}
        <Card className="shadow-sm border-slate-200/60 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/60 backdrop-blur-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg font-bold text-slate-800 dark:text-zinc-100">Próximas Entregas</CardTitle>
              <CardDescription className="text-xs text-slate-400 dark:text-zinc-500">
                Pedidos programados por orden de entrega.
              </CardDescription>
            </div>
            <Button asChild size="sm" variant="ghost" className="text-xs text-slate-500">
              <Link to="/dashboard/pedidos" className="flex items-center">
                Ir a Pedidos
                <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {upcomingDeliveries.length === 0 ? (
              <div className="text-center py-8 text-sm text-slate-400 dark:text-zinc-500">
                No hay entregas pendientes registradas.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Cliente</TableHead>
                      <TableHead>Entrega</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {upcomingDeliveries.map((pedido) => {
                      const clienteName = pedido.cliente
                        ? `${pedido.cliente.nombre} ${pedido.cliente.apellido}`
                        : "Cliente General";

                      return (
                        <TableRow key={pedido.id} className="hover:bg-slate-50/50 dark:hover:bg-zinc-800/40">
                          <TableCell className="font-semibold text-slate-900 dark:text-zinc-100 text-sm animate-pulse-subtle">
                            {clienteName}
                          </TableCell>
                          <TableCell className="text-slate-400 dark:text-zinc-500 text-xs font-medium">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3 text-indigo-500" />
                              {formatDate(pedido.fechaEntrega)}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Badge variant={estadoPedidoBadge[pedido.estado] || "outline"} className="text-[10px] capitalize">
                              {pedido.estado || "pendiente"}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right font-bold text-slate-900 dark:text-zinc-50 text-sm">
                            {formatQ(pedido.total)}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}