import * as React from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { apiClient } from "@/lib/axios-client"
import { toast } from "sonner"

const EMPTY_FORM = {
	nombre: "",
	apellido: "",
	telefono: "",
	direccion: "",
}

export function useClientes() {
	const queryClient = useQueryClient()

	// ── Estado UI ─────────────────────────────────────────────────────────────
	const [searchQuery, setSearchQuery] = React.useState("")
	const [isSheetOpen, setIsSheetOpen] = React.useState(false)
	const [selectedCliente, setSelectedCliente] = React.useState(null)
	const [formData, setFormData] = React.useState(EMPTY_FORM)
	const [errors, setErrors] = React.useState({})
	const [deleteConfirmId, setDeleteConfirmId] = React.useState(null)
	const [deletingClienteName, setDeletingClienteName] = React.useState("")

	// ── Query: Listar Clientes ────────────────────────────────────────────────
	const {
		data: clientes = [],
		isLoading,
		isError,
		error,
	} = useQuery({
		queryKey: ["clientes"],
		queryFn: async () => {
			const response = await apiClient.get("/clientes")
			return response.data
		},
	})

	// ── Mutación: Crear Cliente ───────────────────────────────────────────────
	const createMutation = useMutation({
		mutationFn: async (payload) => {
			const response = await apiClient.post("/clientes", payload)
			return response.data
		},
		onSuccess: (data) => {
			queryClient.invalidateQueries({ queryKey: ["clientes"] })
			toast.success("¡Excelente!", {
				position: "top-center",
				description: `Cliente "${data.nombre} ${data.apellido}" registrado con éxito.`,
				duration: 4000,
			})
			_closeSheet()
		},
		onError: (err) => {
			const message = err.response?.data?.message || "Error al registrar cliente"
			toast.error("Error de Registro", {
				position: "top-center",
				description: message,
			})
		},
	})

	// ── Mutación: Editar Cliente ──────────────────────────────────────────────
	const updateMutation = useMutation({
		mutationFn: async ({ id, payload }) => {
			const response = await apiClient.put(`/clientes/${id}`, payload)
			return response.data
		},
		onSuccess: (data) => {
			queryClient.invalidateQueries({ queryKey: ["clientes"] })
			toast.success("Cambios Guardados", {
				position: "top-center",
				description: `El cliente "${data.nombre} ${data.apellido}" se actualizó correctamente.`,
				variant: "outline",
				duration: 4000,
			})
			_closeSheet()
		},
		onError: (err) => {
			const message = err.response?.data?.message || "Error al actualizar cliente"
			toast.error("Error de Actualización", {
				position: "top-center",
				description: message,
			})
		},
	})

	// ── Mutación: Eliminar Cliente ────────────────────────────────────────────
	const deleteMutation = useMutation({
		mutationFn: async (id) => {
			await apiClient.delete(`/clientes/${id}`)
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["clientes"] })
			toast.success("Cliente Eliminado", {
				position: "top-center",
				description: `"${deletingClienteName}" fue removido del sistema.`,
				duration: 4500,
			})
			setDeleteConfirmId(null)
			setDeletingClienteName("")
		},
		onError: (err) => {
			const message = err.response?.data?.message || "Error al eliminar cliente"
			toast.error("Error de Eliminación", {
				position: "top-center",
				description: message,
			})
			setDeleteConfirmId(null)
			setDeletingClienteName("")
		},
	})

	// ── Filtrado reactivo ─────────────────────────────────────────────────────
	const filteredClientes = React.useMemo(() => {
		const query = searchQuery.trim().toLowerCase()
		if (!query) return clientes
		return clientes.filter((c) => {
			const fullName = `${c.nombre} ${c.apellido}`.toLowerCase()
			return (
				fullName.includes(query) ||
				c.telefono.includes(query) ||
				c.direccion.toLowerCase().includes(query)
			)
		})
	}, [clientes, searchQuery])

	// ── Validación de Formulario ──────────────────────────────────────────────
	const validateForm = () => {
		const tempErrors = {}

		if (!formData.nombre.trim())    tempErrors.nombre   = "El nombre es obligatorio."
		if (!formData.apellido.trim())  tempErrors.apellido = "El apellido es obligatorio."
		if (!formData.direccion.trim()) tempErrors.direccion = "La dirección es obligatoria."

		if (!formData.telefono.trim()) {
			tempErrors.telefono = "El teléfono es obligatorio."
		} else if (!/^\d+$/.test(formData.telefono)) {
			tempErrors.telefono = "Solo se permiten números."
		} else if (formData.telefono.length !== 8) {
			tempErrors.telefono = "Debe tener exactamente 8 dígitos."
		}

		setErrors(tempErrors)
		return Object.keys(tempErrors).length === 0
	}

	// ── Handlers ──────────────────────────────────────────────────────────────
	/** Limpia y cierra el Sheet (uso interno del hook) */
	const _closeSheet = () => {
		setIsSheetOpen(false)
		setSelectedCliente(null)
		setFormData(EMPTY_FORM)
		setErrors({})
	}

	const handleOpenCreate = () => {
		setSelectedCliente(null)
		setFormData(EMPTY_FORM)
		setErrors({})
		setIsSheetOpen(true)
	}

	const handleOpenEdit = (cliente) => {
		setSelectedCliente(cliente)
		setFormData({
			nombre:    cliente.nombre,
			apellido:  cliente.apellido,
			telefono:  cliente.telefono,
			direccion: cliente.direccion,
		})
		setErrors({})
		setIsSheetOpen(true)
	}

	const handleCloseSheet = () => _closeSheet()

	const handleInputChange = (e) => {
		const { id, value } = e.target
		setFormData((prev) => ({ ...prev, [id]: value }))
		// Limpiar el error del campo al escribir
		if (errors[id]) setErrors((prev) => ({ ...prev, [id]: null }))
	}

	const handleSubmit = (e) => {
		e.preventDefault()
		if (!validateForm()) return

		if (selectedCliente) {
			updateMutation.mutate({ id: selectedCliente.id, payload: formData })
		} else {
			createMutation.mutate(formData)
		}
	}

	const handleOpenDeleteConfirm = (cliente) => {
		setDeleteConfirmId(cliente.id)
		setDeletingClienteName(`${cliente.nombre} ${cliente.apellido}`)
	}

	const handleCancelDelete = () => {
		setDeleteConfirmId(null)
		setDeletingClienteName("")
	}

	const handleConfirmDelete = () => {
		if (deleteConfirmId) deleteMutation.mutate(deleteConfirmId)
	}

	const handleRetry = () => {
		queryClient.invalidateQueries({ queryKey: ["clientes"] })
	}

	// ── Valores derivados de las mutaciones ──────────────────────────────────
	const isSubmitting = createMutation.isPending || updateMutation.isPending
	const isDeleting   = deleteMutation.isPending

	return {
		// Estado de la query
		clientes,
		filteredClientes,
		isLoading,
		isError,
		error,

		// Estado del buscador
		searchQuery,
		setSearchQuery,

		// Estado del Sheet (formulario)
		isSheetOpen,
		selectedCliente,
		formData,
		errors,
		isSubmitting,

		// Estado de la confirmación de borrado
		deleteConfirmId,
		deletingClienteName,
		isDeleting,

		// Handlers
		handleOpenCreate,
		handleOpenEdit,
		handleCloseSheet,
		handleInputChange,
		handleSubmit,
		handleOpenDeleteConfirm,
		handleCancelDelete,
		handleConfirmDelete,
		handleRetry,
	}
}
