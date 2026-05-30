import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table"
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
	SheetFooter,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import {
	Search,
	Plus,
	Edit2,
	Trash2,
	Phone,
	MapPin,
	Loader2,
	AlertTriangle,
	UserCheck,
} from "lucide-react"
import { useClientes } from "@/hooks/useClientes"

export function ClientesPage() {
	const {
		filteredClientes,
		isLoading,
		isError,
		error,
		searchQuery,
		setSearchQuery,
		isSheetOpen,
		selectedCliente,
		formData,
		errors,
		isSubmitting,
		deleteConfirmId,
		deletingClienteName,
		isDeleting,
		handleOpenCreate,
		handleOpenEdit,
		handleCloseSheet,
		handleInputChange,
		handleSubmit,
		handleOpenDeleteConfirm,
		handleCancelDelete,
		handleConfirmDelete,
		handleRetry,
	} = useClientes()

	return (
		<div className="flex flex-col gap-6 p-6">
			{/* Header */}
			<div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min" >
				<div className="flex items-center justify-between m-6">
					<div>
						<h1 className="text-2xl font-semibold tracking-tight">Clientes</h1>
						<p className="text-sm text-muted-foreground">
							Directorio de clientes del sistema.
						</p>
					</div>
					<Button onClick={handleOpenCreate}>
						<Plus className="mr-2 h-4 w-4" />
						Nuevo cliente
					</Button>
				</div>

				{/* Search bar */}
				<div className="flex items-center gap-3 m-6">
					<div className="relative flex-1 max-w-sm">
						<Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
						<Input
							className="pl-9"
							placeholder="Buscar por nombre, teléfono o dirección..."
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
						/>
					</div>
					<span className="text-sm text-muted-foreground">
						{filteredClientes.length}{" "}
						{filteredClientes.length === 1 ? "cliente" : "clientes"}
					</span>
				</div>

				{/* Table */}
				<div className="bg-background rounded-md border m-6">
					{isLoading ? (
						<LoadingSkeleton />
					) : isError ? (
						<ErrorState error={error} onRetry={handleRetry} />
					) : filteredClientes.length === 0 ? (
						<EmptyState searchQuery={searchQuery} onCreateClick={handleOpenCreate} />
					) : (
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead>Nombre completo</TableHead>
									<TableHead>Teléfono</TableHead>
									<TableHead>Dirección</TableHead>
									<TableHead className="text-right">Acciones</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{filteredClientes.map((cliente) => (
									<TableRow key={cliente.id}>
										<TableCell className="font-medium">
											<div className="flex items-center gap-3">
												<div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold uppercase">
													{cliente.nombre.charAt(0)}{cliente.apellido.charAt(0)}
												</div>
												<span>{cliente.nombre} {cliente.apellido}</span>
											</div>
										</TableCell>
										<TableCell>
											<div className="flex items-center gap-1.5 text-muted-foreground">
												<Phone className="h-3.5 w-3.5" />
												{cliente.telefono}
											</div>
										</TableCell>
										<TableCell className="max-w-[200px] truncate">
											<div className="flex items-center gap-1.5 text-muted-foreground" title={cliente.direccion}>
												<MapPin className="h-3.5 w-3.5 shrink-0" />
												<span className="truncate">{cliente.direccion}</span>
											</div>
										</TableCell>
										<TableCell className="text-right">
											<div className="flex items-center justify-end gap-2">
												<Button
													variant="ghost"
													size="icon"
													onClick={() => handleOpenEdit(cliente)}
													title="Editar"
												>
													<Edit2 className="h-4 w-4" />
												</Button>
												<Button
													variant="ghost"
													size="icon"
													onClick={() => handleOpenDeleteConfirm(cliente)}
													title="Eliminar"
												>
													<Trash2 className="h-4 w-4 text-destructive" />
												</Button>
											</div>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					)}
				</div>

				{/* Sheet formulario */}
				<Sheet open={isSheetOpen} onOpenChange={(open) => !open && handleCloseSheet()}>
					<SheetContent side="right" className="sm:max-w-md flex flex-col p-0">
						<SheetHeader className="p-6 border-b">
							<SheetTitle>
								{selectedCliente ? "Editar cliente" : "Nuevo cliente"}
							</SheetTitle>
							<SheetDescription>
								{selectedCliente
									? "Actualiza los datos del cliente."
									: "Ingresa los datos del nuevo cliente."}
							</SheetDescription>
						</SheetHeader>

						<form onSubmit={handleSubmit} className="flex-1 flex flex-col justify-between overflow-y-auto">
							<div className="p-6 space-y-5">
								<div className="grid grid-cols-2 gap-4">
									<FormField
										id="nombre"
										label="Nombre"
										value={formData.nombre}
										error={errors.nombre}
										placeholder="Juan"
										onChange={handleInputChange}
									/>
									<FormField
										id="apellido"
										label="Apellido"
										value={formData.apellido}
										error={errors.apellido}
										placeholder="Pérez"
										onChange={handleInputChange}
									/>
								</div>
								<FormField
									id="telefono"
									label="Teléfono (8 dígitos)"
									value={formData.telefono}
									error={errors.telefono}
									placeholder="76543210"
									onChange={handleInputChange}
									maxLength={8}
								/>
								<FormField
									id="direccion"
									label="Dirección"
									value={formData.direccion}
									error={errors.direccion}
									placeholder="Calle Principal #123"
									onChange={handleInputChange}
								/>
							</div>

							<SheetFooter className="p-6 border-t flex flex-row gap-3 justify-end">
								<Button
									type="button"
									variant="outline"
									onClick={handleCloseSheet}
									disabled={isSubmitting}
								>
									Cancelar
								</Button>
								<Button type="submit" disabled={isSubmitting}>
									{isSubmitting ? (
										<><Loader2 className="mr-2 h-4 w-4 animate-spin" />Guardando...</>
									) : (
										<><UserCheck className="mr-2 h-4 w-4" />{selectedCliente ? "Guardar cambios" : "Agregar cliente"}</>
									)}
								</Button>
							</SheetFooter>
						</form>
					</SheetContent>
				</Sheet>

				{/* Modal de confirmación de borrado */}
				{deleteConfirmId && (
					<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
						<div className="bg-card border w-full max-w-sm rounded-lg p-6 shadow-lg space-y-4">
							<div className="flex items-center gap-3">
								<div className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive/10 text-destructive">
									<AlertTriangle className="h-5 w-5" />
								</div>
								<div>
									<h3 className="font-semibold">¿Eliminar cliente?</h3>
									<p className="text-sm text-muted-foreground">
										Se eliminará a <strong>{deletingClienteName}</strong>. Esta acción no se puede deshacer.
									</p>
								</div>
							</div>
							<div className="flex justify-end gap-3">
								<Button variant="outline" onClick={handleCancelDelete} disabled={isDeleting}>
									Cancelar
								</Button>
								<Button variant="destructive" onClick={handleConfirmDelete} disabled={isDeleting}>
									{isDeleting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Eliminando...</> : "Eliminar"}
								</Button>
							</div>
						</div>
					</div>
				)}
			</div>
		</div>
	)
}

function FormField({ id, label, value, error, placeholder, onChange, maxLength }) {
	return (
		<div className="space-y-1.5">
			<Label htmlFor={id}>{label}</Label>
			<Input
				id={id}
				value={value}
				onChange={onChange}
				placeholder={placeholder}
				maxLength={maxLength}
				className={error ? "border-destructive" : ""}
			/>
			{error && (
				<p className="text-xs text-destructive flex items-center gap-1">
					<AlertTriangle className="h-3.5 w-3.5 shrink-0" />
					{error}
				</p>
			)}
		</div>
	)
}

function LoadingSkeleton() {
	return (
		<div className="p-6 space-y-4">
			{[...Array(5)].map((_, i) => (
				<Skeleton key={i} className="h-10 w-full" />
			))}
		</div>
	)
}

function ErrorState({ error, onRetry }) {
	return (
		<div className="flex flex-col items-center justify-center p-12 text-center gap-3">
			<AlertTriangle className="h-8 w-8 text-destructive" />
			<p className="text-sm text-muted-foreground">
				{error?.message || "No se pudo cargar los clientes."}
			</p>
			<Button variant="outline" onClick={onRetry}>Reintentar</Button>
		</div>
	)
}

function EmptyState({ searchQuery, onCreateClick }) {
	return (
		<div className="flex flex-col items-center justify-center p-12 text-center gap-3">
			<p className="text-muted-foreground">
				{searchQuery ? "No se encontraron clientes con ese criterio." : "No hay clientes registrados aún."}
			</p>
			{!searchQuery && (
				<Button onClick={onCreateClick}>
					<Plus className="mr-2 h-4 w-4" />Registrar primer cliente
				</Button>
			)}
		</div>
	)
}
