import * as React from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { ventasService } from "@/lib/services/ventasService"
import { clientesService } from "@/lib/services/clientesService"
import { productosService } from "@/lib/services/productosService"
import { metodosPagoService } from "@/lib/services/metodosPagoService"
import { toast } from "sonner"

export const formatQ = (amount) => `Q ${Number(amount).toFixed(2)}`

export function useVentas() {
	const queryClient = useQueryClient()

	// ── Estados locales de la Venta ──────────────────────────────────────────
	const [cart, setCart] = React.useState([])
	const [searchTerm, setSearchTerm] = React.useState("")
	const [selectedCategory, setSelectedCategory] = React.useState("all")
	const [discount, setDiscount] = React.useState(0)
	const [aplicarIva, setAplicarIva] = React.useState(true)
	const [selectedClienteId, setSelectedClienteId] = React.useState("")
	const [selectedMetodoId, setSelectedMetodoId] = React.useState("")
	const [lastCompletedSale, setLastCompletedSale] = React.useState(null)

	// ── Queries para alimentar el POS ────────────────────────────────────────
	const {
		data: productos = [],
		isLoading: isLoadingProductos,
		isError: isErrorProductos,
	} = useQuery({
		queryKey: ["productos"],
		queryFn: productosService.list,
	})

	const {
		data: clientes = [],
		isLoading: isLoadingClientes,
		isError: isErrorClientes,
	} = useQuery({
		queryKey: ["clientes"],
		queryFn: clientesService.list,
	})

	const {
		data: metodosPago = [],
		isLoading: isLoadingMetodos,
		isError: isErrorMetodos,
	} = useQuery({
		queryKey: ["metodos-pago"],
		queryFn: metodosPagoService.list,
	})

	const {
		data: ventas = [],
		isLoading: isLoadingVentas,
		isError: isErrorVentas,
	} = useQuery({
		queryKey: ["ventas"],
		queryFn: ventasService.list,
	})

	// ── Mutación para registrar la Venta ──────────────────────────────────────
	const createVentaMutation = useMutation({
		mutationFn: ventasService.create,
		onSuccess: (data) => {
			queryClient.invalidateQueries({ queryKey: ["ventas"] })
			toast.success("¡Venta Realizada!", {
				position: "top-center",
				description: `La venta por un total de ${formatQ(data.total)} fue registrada correctamente.`,
				duration: 5000,
			})
			setLastCompletedSale(data)
			// Limpiar estados
			clearCart()
		},
		onError: (err) => {
			const message = err.response?.data?.message || "Error al procesar la venta"
			toast.error("Error de Venta", {
				position: "top-center",
				description: message,
			})
		},
	})

	// ── Categorías dinámicas a partir de los productos ─────────────────────────
	const categories = React.useMemo(() => {
		const cats = [{ id: "all", name: "Todos" }]
		const uniqueCats = new Set()

		productos.forEach((p) => {
			if (p.categoria) {
				uniqueCats.add(JSON.stringify(p.categoria))
			}
		});

		uniqueCats.forEach((cStr) => {
			const cat = JSON.parse(cStr)
			cats.push({ id: cat.id, name: cat.nombre })
		})

		return cats
	}, [productos])

	// ── Filtrado de productos ────────────────────────────────────────────────
	const filteredProducts = React.useMemo(() => {
		return productos.filter((p) => {
			const matchesCategory = selectedCategory === "all" || (p.categoria && p.categoria.id === selectedCategory)
			const matchesSearch = p.nombre.toLowerCase().includes(searchTerm.toLowerCase()) || 
				(p.descripcion && p.descripcion.toLowerCase().includes(searchTerm.toLowerCase()))
			const matchesStock = p.cantidad > 0
			return matchesCategory && matchesSearch && matchesStock
		})
	}, [productos, selectedCategory, searchTerm])

	// ── Auto-seleccionar primer método de pago disponible ─────────────────────
	React.useEffect(() => {
		if (metodosPago.length > 0 && !selectedMetodoId) {
			setSelectedMetodoId(metodosPago[0].id)
		}
	}, [metodosPago, selectedMetodoId])

	// ── Auto-seleccionar cliente "CF" o "Consumidor Final" si existe ──────────
	React.useEffect(() => {
		if (clientes.length > 0 && !selectedClienteId) {
			const cfCliente = clientes.find(
				(c) =>
					c.nombre.toLowerCase().includes("cf") ||
					c.nombre.toLowerCase().includes("consumidor") ||
					c.apellido.toLowerCase().includes("cf")
			)
			if (cfCliente) {
				setSelectedClienteId(cfCliente.id)
			} else {
				setSelectedClienteId(clientes[0].id)
			}
		}
	}, [clientes, selectedClienteId])

	// ── Handlers del Carrito ──────────────────────────────────────────────────
	const addToCart = (product) => {
		setCart((prev) => {
			const existing = prev.find((item) => item.id === product.id)
			if (existing) {
				if (existing.quantity >= product.cantidad) {
					toast.error("Stock insuficiente", {
						position: "top-center",
						description: `No hay más de ${product.cantidad} unidades disponibles de "${product.nombre}".`,
					})
					return prev
				}
				return prev.map((item) =>
					item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
				)
			}
			return [
				...prev,
				{
					id: product.id,
					name: product.nombre,
					price: Number(product.precio_venta),
					quantity: 1,
					maxStock: product.cantidad
				},
			]
		})
	}

	const updateQuantity = (id, delta) => {
		setCart((prev) => {
			return prev
				.map((item) => {
					if (item.id === id) {
						const newQty = item.quantity + delta
						if (newQty > item.maxStock) {
							toast.error("Stock insuficiente", {
								position: "top-center",
								description: `No hay más de ${item.maxStock} unidades disponibles.`,
							})
							return item
						}
						return { ...item, quantity: Math.max(0, newQty) }
					}
					return item
				})
				.filter((item) => item.quantity > 0)
		})
	}

	const removeFromCart = (id) => {
		setCart((prev) => prev.filter((item) => item.id !== id))
	}

	const clearCart = () => {
		setCart([])
		setDiscount(0)
		setAplicarIva(true)
		if (clientes.length > 0) {
			const cfCliente = clientes.find(
				(c) =>
					c.nombre.toLowerCase().includes("cf") ||
					c.nombre.toLowerCase().includes("consumidor") ||
					c.apellido.toLowerCase().includes("cf")
			)
			setSelectedClienteId(cfCliente ? cfCliente.id : clientes[0].id)
		}
		if (metodosPago.length > 0) {
			setSelectedMetodoId(metodosPago[0].id)
		}
	}

	// ── Cálculos de Totales ──────────────────────────────────────────────────
	// En Guatemala el IVA ya está incluido en los precios.
	// Si aplicarIva = true, se muestran los precios tal como vienen.
	// El campo tax se mantiene como 0 para que la vista funcione.
	const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
	const discountAmount = subtotal * (discount / 100)
	const tax = 0 // IVA incluido en precio en Guatemala
	const total = subtotal - discountAmount

	// ── Registrar Venta ───────────────────────────────────────────────────────
	const submitSale = () => {
		if (cart.length === 0) {
			toast.error("Carrito vacío", {
				position: "top-center",
				description: "Debes agregar al menos un producto para registrar la venta.",
			})
			return
		}
		if (!selectedClienteId) {
			toast.error("Cliente requerido", {
				position: "top-center",
				description: "Debes seleccionar un cliente de la base de datos.",
			})
			return
		}
		if (!selectedMetodoId) {
			toast.error("Método de pago requerido", {
				position: "top-center",
				description: "Debes seleccionar un método de pago.",
			})
			return
		}

		const payload = {
			clienteId: selectedClienteId,
			metodoId: selectedMetodoId,
			descuento: discount,
			aplicarIva: aplicarIva,
			detalles: cart.map((item) => ({
				productoId: item.id,
				cantidad: item.quantity,
				precioUnitario: item.price,
			})),
		}

		createVentaMutation.mutate(payload)
	}

	const isLoading = isLoadingProductos || isLoadingClientes || isLoadingMetodos
	const isError = isErrorProductos || isErrorClientes || isErrorMetodos

	return {
		// Catálogo y Filtros
		productos,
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

		// Formato moneda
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
		isPendingSale: createVentaMutation.isPending,
	}
}
