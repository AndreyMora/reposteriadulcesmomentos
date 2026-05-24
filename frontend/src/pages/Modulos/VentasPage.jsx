import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Skeleton } from "@/components/ui/skeleton"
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

        // Cálculos
        subtotal,
        discountAmount,
        tax,
        total,

        // Acciones
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        submitSale,

        // Estados de carga/error
        isLoading,
        isError,
        isPendingSale,
    } = useVentas()

    if (isLoading) {
        return <LoadingPosSkeleton />
    }

    if (isError) {
        return <ErrorPosState />
    }

    return (
        <div className="flex flex-1 flex-col gap-6 p-6 pt-0 animate-in fade-in duration-500">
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
                                Punto de Venta (POS)
                            </span>
                        </div>
                        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground">
                            Nueva Venta
                        </h1>
                        <p className="text-sm text-muted-foreground max-w-xl">
                            Registra pedidos de repostería al instante y mantén al día tus transacciones comerciales.
                        </p>
                    </div>
                </div>
            </div>

            {/* ── POS Layout ───────────────────────────────────────────────── */}
            <div className="flex flex-col xl:flex-row gap-6 items-stretch flex-1">
                {/* ── Sección Catálogo (Izquierda) ────────────────────────────── */}
                <div className="flex flex-1 flex-col gap-4 min-w-0">
                    {/* Buscador & Categorías */}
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
                                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-350 ${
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

                    {/* Grilla de Productos */}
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
                                                    ${Number(product.precio_venta).toFixed(2)}
                                                </span>
                                                <Badge
                                                    variant="secondary"
                                                    className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/10 text-[10px] font-bold"
                                                >
                                                    Disponible
                                                </Badge>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </ScrollArea>
                </div>

                {/* ── Panel de Cobro / Carrito (Derecha) ────────────────────────── */}
                <Card className="flex w-full xl:w-[420px] flex-col border bg-card/90 backdrop-blur-md shadow-lg rounded-2xl shrink-0">
                    <CardHeader className="border-b pb-4 px-6">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-lg font-bold text-foreground">Carrito de Venta</CardTitle>
                            {cart.length > 0 && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={clearCart}
                                    className="text-destructive hover:bg-destructive/10 hover:text-destructive rounded-lg px-2 h-8"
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
                                                    ${item.price.toFixed(2)} c/u
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-1.5 shrink-0">
                                                <Button
                                                    variant="outline"
                                                    size="icon"
                                                    className="h-7 w-7 rounded-lg bg-background hover:bg-muted"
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
                                                    className="h-7 w-7 rounded-lg bg-background hover:bg-muted"
                                                    onClick={() => updateQuantity(item.id, 1)}
                                                >
                                                    <Plus className="h-3 w-3" />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-7 w-7 rounded-lg text-destructive hover:bg-destructive/10 hover:text-destructive ml-1"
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
                                                transferencia: <QrCode className="h-4 w-4" />
                                            }
                                            // Asignación de iconos basada en palabras clave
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
                                                    className={`flex flex-col gap-1.5 h-auto py-3 rounded-xl border transition-all ${
                                                        isSelected
                                                            ? "bg-primary text-primary-foreground border-primary shadow-xs hover:scale-102"
                                                            : "bg-transparent text-muted-foreground hover:bg-muted"
                                                    }`}
                                                >
                                                    {iconMap[key]}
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
                                <span className="font-bold text-foreground">${subtotal.toFixed(2)}</span>
                            </div>
                            {discount > 0 && (
                                <div className="flex justify-between text-xs font-semibold text-emerald-500">
                                    <span>Descuento ({discount}%):</span>
                                    <span>-${discountAmount.toFixed(2)}</span>
                                </div>
                            )}
                            {aplicarIva && (
                                <div className="flex justify-between text-xs font-medium text-muted-foreground">
                                    <span>IVA (16%):</span>
                                    <span className="font-bold text-foreground">${tax.toFixed(2)}</span>
                                </div>
                            )}
                            <Separator className="my-1 border-dashed" />
                            <div className="flex justify-between text-base font-extrabold text-foreground">
                                <span>Total a pagar:</span>
                                <span className="text-primary text-lg font-black">${total.toFixed(2)}</span>
                            </div>
                        </div>

                        {/* Botón Cobrar */}
                        <Button
                            onClick={submitSale}
                            className="mt-4 h-13 text-base font-bold bg-gradient-to-r from-primary to-primary/95 text-primary-foreground hover:from-primary/90 hover:to-primary shadow-lg shadow-primary/10 rounded-xl transition-all duration-300 active:scale-98"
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
                                    Cobrar ${total.toFixed(2)}
                                </>
                            )}
                        </Button>
                    </CardContent>
                </Card>
            </div>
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
                className="mt-5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-2.5 font-semibold"
            >
                Reintentar Carga
            </Button>
        </div>
    )
}