import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Skeleton } from "@/components/ui/skeleton"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import * as React from "react"
import {
    Search,
    Plus,
    Minus,
    Trash2,
    CreditCard,
    Banknote,
    QrCode,
    Receipt,
    User,
    ShoppingBag,
    Percent,
    X,
    Sparkles,
    AlertTriangle,
    Check,
    Calendar,
    Printer,
    FileText,
    ArrowRight,
} from "lucide-react"
import { useVentas } from "@/hooks/useVentas"

export function VentasPage() {
    const {
        // Catálogo y Filtros
        categories,
        selectedCategory,
        setSelectedCategory,
        searchTerm,
        setSearchTerm,
        filteredProducts,

        // Listas auxiliares
        clientes,
        metodosPago,
        ventas,

        // Selección actual
        selectedClienteId,
        setSelectedClienteId,
        selectedMetodoId,
        setSelectedMetodoId,

        // Estado de Venta
        cart,
        discount,
        setDiscount,
        aplicarIva,
        setAplicarIva,
        lastCompletedSale,
        setLastCompletedSale,

        // Cálculos
        subtotal,
        discountAmount,
        tax,
        total,
        formatQ,

        // Acciones
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        submitSale,

        // Estados de carga/error
        isLoading,
        isError,
        isLoadingVentas,
        isErrorVentas,
        isPendingSale,
    } = useVentas()

    // ── Estados Locales ──────────────────────────────────────────────────────
    const [historySearchTerm, setHistorySearchTerm] = React.useState("")
    const [activeReceiptSale, setActiveReceiptSale] = React.useState(null)

    // ── Efecto para abrir modal al finalizar venta con éxito ────────────────
    React.useEffect(() => {
        if (lastCompletedSale) {
            setActiveReceiptSale(lastCompletedSale)
        }
    }, [lastCompletedSale])

    const handleCloseReceipt = () => {
        setActiveReceiptSale(null)
        setLastCompletedSale(null)
    }

    // ── Filtro de Historial de Ventas ────────────────────────────────────────
    const filteredVentas = React.useMemo(() => {
        return (ventas || []).filter((v) => {
            const clientName = `${v.cliente?.nombre || ''} ${v.cliente?.apellido || ''}`.toLowerCase()
            const matchClient = clientName.includes(historySearchTerm.toLowerCase())
            const matchTotal = v.total?.toString().includes(historySearchTerm)
            const matchMethod = (v.pagoVentas?.[0]?.metodo?.nombre || '').toLowerCase().includes(historySearchTerm.toLowerCase())
            const matchNumero = v.comprobantes?.[0]?.numero?.toString().includes(historySearchTerm) || false
            return matchClient || matchTotal || matchMethod || matchNumero
        })
    }, [ventas, historySearchTerm])

    if (isLoading) {
        return <LoadingPosSkeleton />
    }

    if (isError) {
        return <ErrorPosState />
    }

    return (
        <div className="flex flex-1 flex-col gap-6 p-6 pt-0 animate-in fade-in duration-500 relative">
            
            {/* ── Estilos de Impresión Nativa (CSS @media print) ──────────────────── */}
            <style dangerouslySetInnerHTML={{ __html: `
                @media print {
                    body * {
                        visibility: hidden !important;
                    }
                    #printable-receipt, #printable-receipt * {
                        visibility: visible !important;
                    }
                    #printable-receipt {
                        position: absolute !important;
                        left: 0 !important;
                        top: 0 !important;
                        width: 100% !important;
                        max-width: 100% !important;
                        margin: 0 !important;
                        padding: 10px !important;
                        border: none !important;
                        box-shadow: none !important;
                        background: white !important;
                        color: black !important;
                    }
                    .no-print {
                        display: none !important;
                    }
                }
            `}} />

            {/* ── Cabecera POS Premium ──────────────────────────────────────── */}
            <div className="relative overflow-hidden rounded-2xl border bg-gradient-to-tr from-pink-500/10 via-primary/5 to-orange-400/10 p-6 shadow-xs">
                <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-primary/5 blur-3xl" />
                <div className="relative flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2">
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <Sparkles className="h-3 w-3 fill-current animate-pulse" />
                            </span>
                            <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                                Módulo Comercial
                            </span>
                        </div>
                        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground">
                            Punto de Venta y Facturación
                        </h1>
                        <p className="text-sm text-muted-foreground max-w-xl">
                            Administra las transacciones y genera los comprobantes oficiales de Dulces Momentos.
                        </p>
                    </div>
                </div>
            </div>

            {/* ── Interfaz con Pestañas (Tabs) ────────────────────────────────── */}
            <Tabs defaultValue="pos" className="w-full space-y-6">
                <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between bg-card/65 backdrop-blur-md px-6 py-3 rounded-2xl border shadow-xs">
                    <TabsList className="grid grid-cols-2 w-full sm:w-[400px]">
                        <TabsTrigger value="pos" className="font-bold flex items-center gap-2 cursor-pointer">
                            <ShoppingBag className="h-4 w-4" />
                            Nueva Venta
                        </TabsTrigger>
                        <TabsTrigger value="historial" className="font-bold flex items-center gap-2 cursor-pointer">
                            <Receipt className="h-4 w-4" />
                            Historial de Ventas
                        </TabsTrigger>
                    </TabsList>
                    <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 font-bold px-3 py-1 text-xs self-start sm:self-auto">
                        {ventas?.length || 0} Ventas Totales
                    </Badge>
                </div>

                {/* ── PESTAÑA: PUNTO DE VENTA (POS) ────────────────────────────────── */}
                <TabsContent value="pos" className="border-none p-0 outline-none">
                    <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min" >
                        <div className="flex flex-col xl:flex-row gap-6 items-stretch flex-1">
                            {/* Catálogo de Productos (Izquierda) */}
                            <div className="flex flex-1 flex-col gap-4 min-w-0 m-6">
                                <div className="flex flex-col gap-4 bg-card/65 backdrop-blur-md p-4 rounded-2xl border shadow-xs">
                                    <div className="relative">
                                        <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            placeholder="Buscar repostería o postres..."
                                            className="pl-10 py-5 rounded-xl border bg-background/50 focus-visible:ring-2 focus-visible:ring-primary/20"
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                        />
                                    </div>
                                    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
                                        {categories.map((category) => (
                                            <Button
                                                key={category.id}
                                                variant={selectedCategory === category.id ? "default" : "outline"}
                                                size="sm"
                                                onClick={() => setSelectedCategory(category.id)}
                                                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold cursor-pointer transition-all duration-350 ${
                                                    selectedCategory === category.id
                                                        ? "shadow-md bg-primary text-primary-foreground border-primary/20 hover:scale-102"
                                                        : "hover:bg-muted"
                                                }`}
                                            >
                                                {category.name}
                                            </Button>
                                        ))}
                                    </div>
                                </div>

                                <ScrollArea className="flex-1 max-h-[calc(100vh-22rem)]">
                                    {filteredProducts.length === 0 ? (
                                        <div className="flex h-60 flex-col items-center justify-center text-center p-8 bg-card border rounded-2xl">
                                            <ShoppingBag className="mb-2 h-12 w-12 text-muted-foreground/45 animate-bounce" />
                                            <p className="text-sm font-bold text-foreground">
                                                No se encontraron productos
                                            </p>
                                            <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                                                Prueba a buscar otro postre o selecciona una categoría diferente.
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="grid grid-cols-2 gap-4 pr-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
                                            {filteredProducts.map((product) => (
                                                <Card
                                                    key={product.id}
                                                    className="cursor-pointer group flex flex-col justify-between transition-all duration-300 hover:shadow-lg hover:border-primary/20 hover:scale-[1.02] border bg-card/60 backdrop-blur-xs rounded-2xl overflow-hidden"
                                                    onClick={() => addToCart(product)}
                                                >
                                                    <CardContent className="p-4 flex flex-col justify-between h-full">
                                                        <div>
                                                            <div className="mb-3 flex h-28 items-center justify-center rounded-xl bg-gradient-to-tr from-pink-500/5 to-orange-400/5 group-hover:from-pink-500/10 group-hover:to-orange-400/10 transition-colors border border-dashed border-primary/10">
                                                                <ShoppingBag className="h-10 w-10 text-primary/40 group-hover:text-primary/70 transition-transform duration-350 group-hover:scale-110" />
                                                            </div>
                                                            <span className="text-[10px] uppercase font-bold text-primary tracking-wider block mb-1">
                                                                {product.categoria?.nombre || "General"}
                                                            </span>
                                                            <h3 className="line-clamp-2 text-sm font-bold text-foreground tracking-tight leading-snug">
                                                                {product.nombre}
                                                            </h3>
                                                            {product.descripcion && (
                                                                <p className="line-clamp-2 text-[11px] text-muted-foreground leading-normal mt-1">
                                                                    {product.descripcion}
                                                                </p>
                                                            )}
                                                        </div>
                                                        <div className="mt-4 flex items-center justify-between pt-2 border-t border-dashed">
                                                            <span className="font-extrabold text-foreground text-base">
                                                                {formatQ(product.precio_venta)}
                                                            </span>
                                                            <Badge
                                                                variant="secondary"
                                                                className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/10 text-[10px] font-bold"
                                                                title="Unidades disponibles en inventario"
                                                            >
                                                                {product.cantidad} disp.
                                                            </Badge>
                                                        </div>
                                                    </CardContent>
                                                </Card>
                                            ))}
                                        </div>
                                    )}
                                </ScrollArea>
                            </div>

                            {/* Carrito de Venta (Derecha) */}
                            <Card className="flex w-full xl:w-[420px] flex-col border bg-card/90 backdrop-blur-md shadow-lg rounded-2xl shrink-0 m-6">
                                <CardHeader className="border-b pb-4 px-6">
                                    <div className="flex items-center justify-between">
                                        <CardTitle className="text-lg font-bold text-foreground">Carrito de Venta</CardTitle>
                                        {cart.length > 0 && (
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={clearCart}
                                                className="text-destructive hover:bg-destructive/10 hover:text-destructive rounded-lg px-2 h-8 cursor-pointer"
                                            >
                                                <X className="mr-1 h-3.5 w-3.5" />
                                                Limpiar
                                            </Button>
                                        )}
                                    </div>

                                    {/* Selector de Cliente */}
                                    <div className="mt-4 space-y-1.5">
                                        <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                                            <User className="h-3 w-3 text-primary" /> Cliente (Requerido)
                                        </label>
                                        <div className="relative">
                                            <select
                                                value={selectedClienteId}
                                                onChange={(e) => setSelectedClienteId(e.target.value)}
                                                className="w-full text-sm border bg-background/50 hover:bg-background/80 transition-colors p-2.5 pr-8 rounded-xl outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer appearance-none font-medium"
                                            >
                                                <option value="" disabled>Seleccione un cliente...</option>
                                                {clientes.map((c) => (
                                                    <option key={c.id} value={c.id}>
                                                        {c.nombre} {c.apellido} ({c.telefono})
                                                    </option>
                                                ))}
                                            </select>
                                            <div className="absolute right-3 top-3.5 pointer-events-none w-2 h-2 border-r-2 border-b-2 border-muted-foreground transform rotate-45" />
                                        </div>
                                    </div>
                                </CardHeader>

                                <CardContent className="flex flex-1 flex-col p-6">
                                    {/* Lista de Items */}
                                    <ScrollArea className="flex-1 max-h-[320px] -mx-2 px-2">
                                        {cart.length === 0 ? (
                                            <div className="flex h-56 flex-col items-center justify-center text-center">
                                                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-pink-500/5 to-orange-400/5 border border-primary/10 text-primary/40 mb-3 shadow-inner">
                                                    <ShoppingBag className="h-6 w-6" />
                                                </div>
                                                <p className="text-sm font-bold text-foreground">El carrito está vacío</p>
                                                <p className="text-xs text-muted-foreground mt-1 max-w-[200px]">
                                                    Toca los pasteles del catálogo para agregarlos aquí.
                                                </p>
                                            </div>
                                        ) : (
                                            <div className="space-y-3">
                                                {cart.map((item) => (
                                                    <div
                                                        key={item.id}
                                                        className="flex items-center gap-3 rounded-xl border p-3 bg-muted/20 hover:bg-muted/40 transition-colors"
                                                    >
                                                        <div className="flex-1 min-w-0">
                                                            <p className="text-xs font-bold text-foreground truncate">{item.name}</p>
                                                            <p className="text-xs font-semibold text-primary mt-0.5">
                                                                {formatQ(item.price)} c/u
                                                            </p>
                                                        </div>
                                                        <div className="flex items-center gap-1.5 shrink-0">
                                                            <Button
                                                                variant="outline"
                                                                size="icon"
                                                                className="h-7 w-7 rounded-lg bg-background hover:bg-muted cursor-pointer"
                                                                onClick={() => updateQuantity(item.id, -1)}
                                                            >
                                                                <Minus className="h-3 w-3" />
                                                            </Button>
                                                            <span className="w-6 text-center text-xs font-extrabold text-foreground">
                                                                {item.quantity}
                                                            </span>
                                                            <Button
                                                                variant="outline"
                                                                size="icon"
                                                                className="h-7 w-7 rounded-lg bg-background hover:bg-muted cursor-pointer"
                                                                onClick={() => updateQuantity(item.id, 1)}
                                                            >
                                                                <Plus className="h-3 w-3" />
                                                            </Button>
                                                            <Button
                                                                variant="ghost"
                                                                size="icon"
                                                                className="h-7 w-7 rounded-lg text-destructive hover:bg-destructive/10 hover:text-destructive ml-1 cursor-pointer"
                                                                onClick={() => removeFromCart(item.id)}
                                                            >
                                                                <Trash2 className="h-3.5 w-3.5" />
                                                            </Button>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </ScrollArea>

                                    {/* Descuento e IVA */}
                                    {cart.length > 0 && (
                                        <div className="mt-4 pt-4 border-t border-dashed space-y-3.5">
                                            <div className="flex gap-4">
                                                {/* Input de Descuento */}
                                                <div className="flex-1">
                                                    <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1 mb-1">
                                                        <Percent className="h-3 w-3" /> Desc. (%)
                                                    </label>
                                                    <div className="relative">
                                                        <Input
                                                            type="number"
                                                            placeholder="0"
                                                            min="0"
                                                            max="100"
                                                            className="h-9 rounded-xl border bg-background/50 focus-visible:ring-1 focus-visible:ring-primary"
                                                            value={discount || ""}
                                                            onChange={(e) =>
                                                                setDiscount(Math.min(100, Math.max(0, Number(e.target.value))))
                                                            }
                                                        />
                                                    </div>
                                                </div>

                                                {/* Interruptor de IVA */}
                                                <div className="flex flex-col justify-end">
                                                    <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                                                        IVA (16%)
                                                    </label>
                                                    <button
                                                        type="button"
                                                        onClick={() => setAplicarIva(!aplicarIva)}
                                                        className={`relative inline-flex h-9 w-16 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-250 ease-in-out outline-none ${
                                                            aplicarIva ? "bg-primary" : "bg-muted"
                                                        }`}
                                                    >
                                                        <span
                                                            className={`pointer-events-none block h-5 w-5 rounded-full bg-background shadow-lg ring-0 transition duration-250 ease-in-out ${
                                                                aplicarIva ? "translate-x-7" : "translate-x-0"
                                                            }`}
                                                        />
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Selector de Método de Pago */}
                                            <div className="space-y-1.5">
                                                <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                                                    Método de Pago
                                                </label>
                                                <div className="grid grid-cols-3 gap-2">
                                                    {metodosPago.map((mp) => {
                                                        const isSelected = selectedMetodoId === mp.id
                                                        const iconMap = {
                                                            efectivo: <Banknote className="h-4 w-4" />,
                                                            tarjeta: <CreditCard className="h-4 w-4" />,
                                                            qr: <QrCode className="h-4 w-4" />,
                                                        }
                                                        const key = mp.nombre.toLowerCase().includes("efec") 
                                                            ? "efectivo" 
                                                            : mp.nombre.toLowerCase().includes("tarj") 
                                                            ? "tarjeta" 
                                                            : "qr"

                                                        return (
                                                            <Button
                                                                key={mp.id}
                                                                type="button"
                                                                variant={isSelected ? "default" : "outline"}
                                                                onClick={() => setSelectedMetodoId(mp.id)}
                                                                className={`flex flex-col gap-1.5 h-auto py-3 rounded-xl border cursor-pointer transition-all ${
                                                                    isSelected
                                                                        ? "bg-primary text-primary-foreground border-primary shadow-xs hover:scale-102 animate-in duration-300"
                                                                        : "bg-transparent text-muted-foreground hover:bg-muted"
                                                                }`}
                                                            >
                                                                {iconMap[key] || <QrCode className="h-4 w-4" />}
                                                                <span className="text-[10px] font-bold">{mp.nombre}</span>
                                                                {isSelected && <Check className="absolute top-1.5 right-1.5 h-2.5 w-2.5 text-primary-foreground" />}
                                                            </Button>
                                                        )
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Totales */}
                                    <div className="mt-4 space-y-2 rounded-2xl bg-muted/40 border p-4 shadow-inner">
                                        <div className="flex justify-between text-xs font-medium text-muted-foreground">
                                            <span>Subtotal:</span>
                                            <span className="font-bold text-foreground">{formatQ(subtotal)}</span>
                                        </div>
                                        {discount > 0 && (
                                            <div className="flex justify-between text-xs font-semibold text-emerald-500">
                                                <span>Descuento ({discount}%):</span>
                                                <span>-{formatQ(discountAmount)}</span>
                                            </div>
                                        )}
                                        {aplicarIva && (
                                            <div className="flex justify-between text-xs font-medium text-muted-foreground">
                                                <span>IVA (16%):</span>
                                                <span className="font-bold text-foreground">{formatQ(tax)}</span>
                                            </div>
                                        )}
                                        <Separator className="my-1 border-dashed" />
                                        <div className="flex justify-between text-base font-extrabold text-foreground">
                                            <span>Total a pagar:</span>
                                            <span className="text-primary text-lg font-black">{formatQ(total)}</span>
                                        </div>
                                    </div>

                                    {/* Botón Cobrar */}
                                    <Button
                                        onClick={submitSale}
                                        className="mt-4 h-13 text-base font-bold bg-gradient-to-r from-primary to-primary/95 text-primary-foreground hover:from-primary/90 hover:to-primary shadow-lg shadow-primary/10 rounded-xl transition-all duration-300 active:scale-98 cursor-pointer"
                                        disabled={cart.length === 0 || isPendingSale}
                                    >
                                        {isPendingSale ? (
                                            <>
                                                <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-2 border-t-primary-foreground rounded-full animate-spin mr-2" />
                                                Registrando Venta...
                                            </>
                                        ) : (
                                            <>
                                                <Receipt className="mr-2 h-5 w-5" />
                                                Cobrar {formatQ(total)}
                                            </>
                                        )}
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </TabsContent>

                {/* ── PESTAÑA: HISTORIAL DE VENTAS ───────────────────────────────── */}
                <TabsContent value="historial" className="border-none p-0 outline-none">
                    <div className="rounded-xl bg-card border shadow-xs p-6 space-y-6">
                        {/* Buscador de Historial */}
                        <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
                            <div className="space-y-1">
                                <h3 className="font-heading text-lg font-bold text-foreground">Registro de Transacciones</h3>
                                <p className="text-xs text-muted-foreground">Consulte o previsualice comprobantes de ventas anteriores.</p>
                            </div>
                            <div className="relative w-full md:w-80">
                                <Search className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Buscar por cliente, total o método..."
                                    className="pl-10 rounded-xl border bg-background/50"
                                    value={historySearchTerm}
                                    onChange={(e) => setHistorySearchTerm(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Listado en Tabla */}
                        {isLoadingVentas ? (
                            <div className="space-y-3 py-6">
                                <Skeleton className="h-10 w-full rounded-xl" />
                                <Skeleton className="h-16 w-full rounded-xl" />
                                <Skeleton className="h-16 w-full rounded-xl" />
                                <Skeleton className="h-16 w-full rounded-xl" />
                            </div>
                        ) : isErrorVentas ? (
                            <div className="flex flex-col items-center justify-center p-12 text-center border border-dashed rounded-2xl">
                                <AlertTriangle className="h-10 w-10 text-destructive mb-2" />
                                <p className="text-sm font-bold text-foreground">Error al cargar el historial</p>
                                <p className="text-xs text-muted-foreground mt-1">No se pudo sincronizar el historial de ventas.</p>
                            </div>
                        ) : filteredVentas.length === 0 ? (
                            <div className="flex h-60 flex-col items-center justify-center text-center p-8 border border-dashed rounded-2xl">
                                <Receipt className="mb-2 h-12 w-12 text-muted-foreground/40" />
                                <p className="text-sm font-bold text-foreground">No se encontraron ventas</p>
                                <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                                    Ninguna venta coincide con el término de búsqueda ingresado.
                                </p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto rounded-xl border bg-card shadow-inner">
                                <table className="w-full border-collapse text-left text-sm text-muted-foreground">
                                    <thead className="bg-muted/40 text-xs font-bold uppercase tracking-wider text-foreground border-b">
                                        <tr>
                                            <th className="px-6 py-4">No. Documento</th>
                                            <th className="px-6 py-4">Fecha</th>
                                            <th className="px-6 py-4">Cliente</th>
                                            <th className="px-6 py-4">Método de Pago</th>
                                            <th className="px-6 py-4 text-right">Total</th>
                                            <th className="px-6 py-4 text-center">Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {filteredVentas.map((venta) => {
                                            const comp = venta.comprobantes?.[0]
                                            const docName = comp 
                                                ? `${comp.tipo === 'Factura' ? 'FAC' : 'COMP'}-${String(comp.numero).padStart(6, '0')}`
                                                : 'COMP-TEMP'
                                            const mp = venta.pagoVentas?.[0]?.metodo?.nombre || 'Efectivo'
                                            const mpIcon = mp.toLowerCase().includes("efec") 
                                                ? <Banknote className="h-3.5 w-3.5 mr-1.5 text-emerald-500" />
                                                : mp.toLowerCase().includes("tarj") 
                                                ? <CreditCard className="h-3.5 w-3.5 mr-1.5 text-blue-500" />
                                                : <QrCode className="h-3.5 w-3.5 mr-1.5 text-purple-500" />

                                            return (
                                                <tr key={venta.id} className="hover:bg-muted/30 transition-colors">
                                                    <td className="px-6 py-4 font-bold text-foreground">{docName}</td>
                                                    <td className="px-6 py-4 font-medium">
                                                        <span className="flex items-center gap-1.5">
                                                            <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                                                            {new Date(venta.fecha || venta.createdAt).toLocaleDateString()} {new Date(venta.fecha || venta.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 font-semibold text-foreground">
                                                        {venta.cliente ? `${venta.cliente.nombre} ${venta.cliente.apellido}` : 'Consumidor Final'}
                                                    </td>
                                                    <td className="px-6 py-4 font-medium">
                                                        <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-1 text-xs font-semibold">
                                                            {mpIcon}
                                                            {mp}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-right font-extrabold text-foreground">{formatQ(venta.total)}</td>
                                                    <td className="px-6 py-4 text-center">
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            onClick={() => setActiveReceiptSale(venta)}
                                                            className="rounded-lg h-8 text-xs font-bold gap-1 cursor-pointer hover:bg-primary/10 hover:text-primary transition-colors"
                                                        >
                                                            <FileText className="h-3.5 w-3.5" />
                                                            Ver Comprobante
                                                        </Button>
                                                    </td>
                                                </tr>
                                            )
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </TabsContent>
            </Tabs>

            {/* ── MODAL: PREVISUALIZACIÓN DE COMPROBANTE E IMPRESIÓN ───────────── */}
            {activeReceiptSale && (
                <div className="fixed inset-0 bg-background/80 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200 no-print">
                    <div className="bg-card border text-card-foreground shadow-2xl rounded-3xl max-w-md w-full p-6 relative flex flex-col gap-4 animate-in zoom-in-95 duration-200 max-h-[95vh] overflow-y-auto">
                        
                        {/* Cabecera del Modal (No Imprimible) */}
                        <div className="flex items-center justify-between border-b pb-3 no-print">
                            <h2 className="font-heading text-base font-bold flex items-center gap-1.5 text-foreground">
                                <Receipt className="h-5 w-5 text-primary" />
                                Previsualizar Comprobante
                            </h2>
                            <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-8 w-8 rounded-lg cursor-pointer text-muted-foreground hover:bg-muted"
                                onClick={handleCloseReceipt}
                            >
                                <X className="h-4 w-4" />
                            </Button>
                        </div>

                        {/* DOCUMENTO IMPRIMIBLE */}
                        <div id="printable-receipt" className="bg-white text-black p-4 rounded-xl border border-dashed border-gray-300 font-mono text-xs space-y-4 shadow-xs">
                            
                            {/* Logo y Encabezado Comercial */}
                            <div className="text-center space-y-1">
                                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-pink-100 text-pink-500 mb-1 no-print">
                                    <Sparkles className="h-5 w-5" />
                                </div>
                                <h1 className="text-base font-black tracking-tight uppercase text-gray-900">DULCES MOMENTOS</h1>
                                <p className="text-[10px] text-gray-500 font-semibold uppercase leading-tight">Repostería Fina & Pastelería Artesanal</p>
                                <p className="text-[9px] text-gray-400">NIT: 8765432-1</p>
                                <p className="text-[9px] text-gray-400 leading-tight">Calle Real 4-12, Ciudad de Guatemala</p>
                                <p className="text-[9px] text-gray-400">Tel: +502 2234 5678</p>
                            </div>

                            <Separator className="border-gray-200 border-dashed" />

                            {/* Metadatos del Comprobante */}
                            <div className="space-y-1 text-gray-700">
                                <div className="flex justify-between">
                                    <span className="font-bold text-gray-900">
                                        {activeReceiptSale.comprobantes?.[0]?.tipo || "Comprobante"} de Venta
                                    </span>
                                    <span className="font-extrabold text-gray-900">
                                        No: {activeReceiptSale.comprobantes?.[0]?.numero 
                                            ? String(activeReceiptSale.comprobantes[0].numero).padStart(6, "0") 
                                            : "TEMP-001"}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Fecha Emisión:</span>
                                    <span>{new Date(activeReceiptSale.fecha || activeReceiptSale.createdAt).toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Cajero:</span>
                                    <span>{activeReceiptSale.user ? `${activeReceiptSale.user.firstName} ${activeReceiptSale.user.lastName}` : "Administrador"}</span>
                                </div>
                                <div className="flex justify-between border-t pt-1 mt-1 border-gray-100">
                                    <span>Cliente:</span>
                                    <span className="font-bold text-gray-900">
                                        {activeReceiptSale.cliente 
                                            ? `${activeReceiptSale.cliente.nombre} ${activeReceiptSale.cliente.apellido}` 
                                            : "Consumidor Final"}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Dirección:</span>
                                    <span>{activeReceiptSale.cliente?.direccion || "Ciudad"}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>NIT/Tel:</span>
                                    <span>{activeReceiptSale.cliente?.telefono || "CF"}</span>
                                </div>
                            </div>

                            <Separator className="border-gray-200 border-dashed" />

                            {/* Listado de Items en Detalle */}
                            <div className="space-y-2">
                                <div className="grid grid-cols-12 font-bold text-gray-900 border-b pb-1 text-[10px]">
                                    <span className="col-span-6">Producto</span>
                                    <span className="col-span-2 text-center">Cant.</span>
                                    <span className="col-span-2 text-right">Unit.</span>
                                    <span className="col-span-2 text-right">Sub.</span>
                                </div>
                                <div className="space-y-1.5">
                                    {(activeReceiptSale.detalleVenta || []).map((detalle, idx) => (
                                        <div key={detalle.id || idx} className="grid grid-cols-12 text-[10px] text-gray-700 leading-tight">
                                            <span className="col-span-6 font-semibold text-gray-900 truncate">{detalle.producto?.nombre || "Producto Repostería"}</span>
                                            <span className="col-span-2 text-center">{detalle.cantidad}</span>
                                            <span className="col-span-2 text-right">{Number(detalle.precioUnitario).toFixed(2)}</span>
                                            <span className="col-span-2 text-right font-bold text-gray-900">{Number(detalle.subtotal).toFixed(2)}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <Separator className="border-gray-200 border-dashed" />

                            {/* Resumen de Totales */}
                            <div className="space-y-1 text-gray-800 text-[10px]">
                                <div className="flex justify-between">
                                    <span>Subtotal:</span>
                                    <span>{formatQ(activeReceiptSale.detalleVenta?.reduce((s, i) => s + Number(i.subtotal), 0) || activeReceiptSale.total)}</span>
                                </div>
                                {activeReceiptSale.descuento > 0 && (
                                    <div className="flex justify-between text-emerald-600 font-bold">
                                        <span>Descuento ({activeReceiptSale.descuento}%):</span>
                                        <span>-{formatQ(
                                            (activeReceiptSale.detalleVenta?.reduce((s, i) => s + Number(i.subtotal), 0) || 0) * (Number(activeReceiptSale.descuento) / 100)
                                        )}</span>
                                    </div>
                                )}
                                <div className="flex justify-between font-bold text-xs text-gray-900 border-t pt-1.5 mt-1 border-gray-200">
                                    <span className="uppercase tracking-wider">Total Final:</span>
                                    <span className="text-sm font-black">{formatQ(activeReceiptSale.total)}</span>
                                </div>
                            </div>

                            <Separator className="border-gray-200 border-dashed" />

                            {/* Detalles de Pago */}
                            <div className="text-[10px] text-gray-700 leading-tight space-y-0.5">
                                <div className="flex justify-between">
                                    <span>Método de Pago:</span>
                                    <span className="font-bold text-gray-900 uppercase">
                                        {activeReceiptSale.pagoVentas?.[0]?.metodo?.nombre || "Efectivo"}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Monto Recibido:</span>
                                    <span>{formatQ(activeReceiptSale.total)}</span>
                                </div>
                            </div>

                            {/* Mensaje de Despedida */}
                            <div className="text-center pt-2 space-y-1">
                                <p className="text-[10px] font-bold text-gray-950 uppercase italic tracking-wide">¡Gracias por endulzar tu día!</p>
                                <p className="text-[8px] text-gray-400">Conserve este recibo para cualquier cambio o aclaración.</p>
                                <p className="text-[8px] text-gray-400">Dulces Momentos, Repostería Premium</p>
                            </div>
                        </div>

                        {/* Botones de Control (No Imprimibles) */}
                        <div className="flex gap-3 justify-end pt-2 border-t no-print">
                            <Button 
                                variant="outline" 
                                className="rounded-xl flex items-center gap-1.5 cursor-pointer font-bold"
                                onClick={handleCloseReceipt}
                            >
                                <ArrowRight className="h-4 w-4" />
                                Salir
                            </Button>
                            <Button 
                                onClick={() => window.print()}
                                className="rounded-xl bg-primary text-primary-foreground hover:bg-primary/95 flex items-center gap-1.5 cursor-pointer font-bold shadow-md shadow-primary/10"
                            >
                                <Printer className="h-4 w-4" />
                                Imprimir Comprobante
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

// ── SUBCOMPONENTES AUXILIARES ──────────────────────────────────────────────────

function LoadingPosSkeleton() {
    return (
        <div className="flex flex-1 flex-col gap-6 p-6 pt-0">
            <Skeleton className="h-32 w-full rounded-2xl" />
            <div className="flex flex-col xl:flex-row gap-6 flex-1">
                <div className="flex-1 flex flex-col gap-4">
                    <Skeleton className="h-24 w-full rounded-2xl" />
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
                        {[...Array(8)].map((_, i) => (
                            <Skeleton key={i} className="h-48 rounded-2xl" />
                        ))}
                    </div>
                </div>
                <Skeleton className="w-full xl:w-[420px] h-[580px] rounded-2xl" />
            </div>
        </div>
    )
}

function ErrorPosState() {
    return (
        <div className="flex flex-col items-center justify-center p-20 text-center flex-1 h-[70vh]">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10 text-destructive mb-4 animate-bounce">
                <AlertTriangle className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-foreground">Error al inicializar Punto de Venta</h3>
            <p className="text-sm text-muted-foreground max-w-sm mt-1.5">
                No pudimos establecer conexión con los servidores para sincronizar productos o clientes.
            </p>
            <Button
                onClick={() => window.location.reload()}
                className="mt-5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-2.5 font-semibold cursor-pointer"
            >
                Reintentar Carga
            </Button>
        </div>
    )
}