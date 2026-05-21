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
import {
	Search,
	Plus,
	Edit2,
	Trash2,
	UserCheck,
	MapPin,
	Phone,
	Loader2,
	AlertTriangle,
	UserX,
	Sparkles,
	Heart,
} from "lucide-react"
import { useClientes } from "@/hooks/useClientes"

export function ClientesPage() {
	const {
		// Query
		filteredClientes,
		isLoading,
		isError,
		error,

		// Buscador
		searchQuery,
		setSearchQuery,

		// Sheet
		isSheetOpen,
		selectedCliente,
		formData,
		errors,
		isSubmitting,

		// Borrado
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
	} = useClientes()

	return (
		<div className="flex flex-1 flex-col gap-6 p-6 pt-0 animate-in fade-in duration-500">

			{/* ── Cabecera Premium ──────────────────────────────────────────── */}
			<div className="relative overflow-hidden rounded-2xl border bg-gradient-to-tr from-pink-500/10 via-primary/5 to-orange-400/10 p-6 md:p-8 shadow-xs">
				<div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-primary/5 blur-3xl" />
				<div className="absolute right-10 bottom-0 h-24 w-24 rounded-full bg-pink-400/5 blur-2xl" />

				<div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
					<div className="space-y-1">
						<div className="flex items-center gap-2">
							<span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-primary">
								<Heart className="h-3 w-3 fill-current" />
							</span>
							<span className="text-xs font-semibold text-primary uppercase tracking-wider">
								Gestión Comercial
							</span>
						</div>
						<h1 className="font-heading text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
							Nuestros Clientes
						</h1>
						<p className="text-sm md:text-base text-muted-foreground max-w-xl">
							Administra el directorio de clientes de{" "}
							<span className="font-semibold text-primary">Dulces Momentos</span>, ideal
							para registrar facturación, ventas y pedidos personalizados.
						</p>
					</div>

					<Button
						onClick={handleOpenCreate}
						className="w-full md:w-auto bg-gradient-to-r from-primary to-primary/95 text-primary-foreground hover:from-primary/90 hover:to-primary shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 active:scale-98 font-semibold py-6 rounded-xl border border-primary/20"
					>
						<Plus className="mr-2 h-5 w-5" />
						Nuevo Cliente
					</Button>
				</div>
			</div>

			{/* ── Barra de búsqueda ─────────────────────────────────────────── */}
			<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-card/65 backdrop-blur-md p-4 rounded-2xl border shadow-xs hover:border-primary/10 transition-colors duration-300">
				<div className="relative flex-1 max-w-md">
					<Search className="absolute top-3 left-3.5 h-4 w-4 text-muted-foreground" />
					<Input
						placeholder="Buscar por nombre, teléfono o dirección..."
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)}
						className="pl-10 py-5 rounded-xl border bg-background/50 hover:bg-background/80 focus-visible:bg-background focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:border-primary transition-all duration-200"
					/>
				</div>
				<div className="text-xs text-muted-foreground font-semibold bg-muted/40 px-4 py-2.5 rounded-xl border">
					Total:{" "}
					<span className="font-bold bg-primary/10 text-primary px-1.5 py-0.5 rounded-md ml-1">
						{filteredClientes.length}
					</span>{" "}
					{filteredClientes.length === 1 ? "cliente" : "clientes"}
				</div>
			</div>

			{/* ── Tabla de Clientes ─────────────────────────────────────────── */}
			<div className="flex-1 rounded-2xl bg-card border shadow-xs overflow-hidden hover:shadow-md transition-shadow duration-300">
				{isLoading ? (
					<LoadingSkeleton />
				) : isError ? (
					<ErrorState error={error} onRetry={handleRetry} />
				) : filteredClientes.length === 0 ? (
					<EmptyState searchQuery={searchQuery} onCreateClick={handleOpenCreate} />
				) : (
					<div className="overflow-x-auto">
						<Table>
							<TableHeader className="bg-muted/40">
								<TableRow className="border-b">
									<TableHead className="font-bold text-foreground py-4 pl-6 text-xs uppercase tracking-wider">
										Nombre Completo
									</TableHead>
									<TableHead className="font-bold text-foreground py-4 text-xs uppercase tracking-wider">
										Teléfono
									</TableHead>
									<TableHead className="font-bold text-foreground py-4 text-xs uppercase tracking-wider">
										Dirección de Entrega
									</TableHead>
									<TableHead className="text-right font-bold text-foreground py-4 pr-8 text-xs uppercase tracking-wider">
										Acciones
									</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{filteredClientes.map((cliente) => (
									<ClienteRow
										key={cliente.id}
										cliente={cliente}
										onEdit={handleOpenEdit}
										onDelete={handleOpenDeleteConfirm}
									/>
								))}
							</TableBody>
						</Table>
					</div>
				)}
			</div>

			{/* ── Sheet de Alta / Edición ───────────────────────────────────── */}
			<Sheet
				open={isSheetOpen}
				onOpenChange={(open) => !open && handleCloseSheet()}
			>
				<SheetContent
					side="right"
					className="sm:max-w-md border-l shadow-2xl flex flex-col p-0 bg-card/98 backdrop-blur-lg"
				>
					<SheetHeader className="p-6 border-b bg-gradient-to-r from-pink-500/5 via-primary/5 to-transparent font-heading">
						<SheetTitle className="text-2xl font-extrabold text-foreground flex items-center gap-2">
							<Sparkles className="h-5 w-5 text-primary animate-pulse" />
							{selectedCliente ? "Modificar Cliente" : "Registrar Cliente"}
						</SheetTitle>
						<SheetDescription>
							{selectedCliente
								? "Actualiza los datos personales y de ubicación de tu cliente habitual."
								: "Ingresa los datos para registrar un cliente de forma inmediata."}
						</SheetDescription>
					</SheetHeader>

					<form
						onSubmit={handleSubmit}
						className="flex-1 flex flex-col justify-between overflow-y-auto"
					>
						<div className="p-6 space-y-6">
							{/* Nombre / Apellido */}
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

							{/* Teléfono */}
							<div className="space-y-2">
								<Label
									htmlFor="telefono"
									className="text-xs font-bold uppercase text-muted-foreground tracking-wider"
								>
									Teléfono de Contacto (8 dígitos)
								</Label>
								<div className="relative">
									<Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
									<Input
										id="telefono"
										value={formData.telefono}
										onChange={handleInputChange}
										placeholder="76543210"
										maxLength={8}
										className={`pl-10 py-5 rounded-xl border focus-visible:ring-2 focus-visible:ring-offset-0 ${
											errors.telefono
												? "border-destructive focus-visible:ring-destructive/30"
												: "focus-visible:ring-primary/20 focus-visible:border-primary"
										}`}
									/>
								</div>
								{errors.telefono && <FieldError message={errors.telefono} />}
							</div>

							{/* Dirección */}
							<div className="space-y-2">
								<Label
									htmlFor="direccion"
									className="text-xs font-bold uppercase text-muted-foreground tracking-wider"
								>
									Dirección Completa de Envío
								</Label>
								<div className="relative">
									<MapPin className="absolute left-3.5 top-3.5 h-4 w-4 text-muted-foreground" />
									<Input
										id="direccion"
										value={formData.direccion}
										onChange={handleInputChange}
										placeholder="Calle de la Repostería #456"
										className={`pl-10 py-5 rounded-xl border focus-visible:ring-2 focus-visible:ring-offset-0 ${
											errors.direccion
												? "border-destructive focus-visible:ring-destructive/30"
												: "focus-visible:ring-primary/20 focus-visible:border-primary"
										}`}
									/>
								</div>
								{errors.direccion && <FieldError message={errors.direccion} />}
							</div>
						</div>

						<SheetFooter className="p-6 border-t bg-muted/20 mt-auto flex flex-row items-center justify-end gap-3">
							<Button
								type="button"
								variant="outline"
								onClick={handleCloseSheet}
								className="w-full sm:w-auto rounded-xl py-5"
								disabled={isSubmitting}
							>
								Cerrar
							</Button>
							<Button
								type="submit"
								className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/95 font-semibold rounded-xl py-5 shadow-md shadow-primary/15"
								disabled={isSubmitting}
							>
								{isSubmitting ? (
									<>
										<Loader2 className="mr-2 h-4 w-4 animate-spin" />
										Guardando...
									</>
								) : (
									<>
										<UserCheck className="mr-2 h-4 w-4" />
										{selectedCliente ? "Guardar Cambios" : "Agregar Cliente"}
									</>
								)}
							</Button>
						</SheetFooter>
					</form>
				</SheetContent>
			</Sheet>

			{/* ── Modal de Confirmación de Borrado ─────────────────────────── */}
			{deleteConfirmId && (
				<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-md p-4 animate-in fade-in duration-300">
					<div className="bg-card/95 border border-primary/10 w-full max-w-md rounded-3xl p-8 shadow-2xl space-y-5 animate-in zoom-in-95 duration-200">
						<div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive shadow-inner">
							<AlertTriangle className="h-7 w-7 animate-pulse" />
						</div>
						<div className="space-y-2">
							<h3 className="font-heading text-xl font-bold tracking-tight text-foreground">
								¿Eliminar cliente permanentemente?
							</h3>
							<p className="text-sm text-muted-foreground leading-relaxed">
								Estás a punto de borrar a{" "}
								<span className="font-semibold text-foreground bg-muted/60 px-1.5 py-0.5 rounded-md border">
									{deletingClienteName}
								</span>{" "}
								de la base de datos. Los registros históricos de sus compras permanecerán
								protegidos.
							</p>
						</div>
						<div className="flex items-center justify-end gap-3 pt-3">
							<Button
								variant="outline"
								onClick={handleCancelDelete}
								className="rounded-xl px-5"
								disabled={isDeleting}
							>
								Conservar cliente
							</Button>
							<Button
								variant="destructive"
								onClick={handleConfirmDelete}
								disabled={isDeleting}
								className="bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-xl px-5 font-semibold"
							>
								{isDeleting ? (
									<>
										<Loader2 className="mr-2 h-4 w-4 animate-spin" />
										Borrando...
									</>
								) : (
									"Sí, eliminar permanentemente"
								)}
							</Button>
						</div>
					</div>
				</div>
			)}
		</div>
	)
}

// ── Subcomponentes ─────────────────────────────────────────────────────────────

/** Fila de cliente en la tabla */
function ClienteRow({ cliente, onEdit, onDelete }) {
	return (
		<TableRow className="group border-b hover:bg-muted/15 transition-all duration-300">
			<TableCell className="py-4 pl-6">
				<div className="flex items-center gap-3">
					<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-tr from-primary to-orange-400 text-white text-base font-extrabold uppercase shadow-sm border border-primary/20 transition-transform duration-300 group-hover:scale-105">
						{cliente.nombre.charAt(0)}{cliente.apellido.charAt(0)}
					</div>
					<div>
						<span className="block font-bold text-foreground text-sm md:text-base group-hover:text-primary transition-colors duration-250">
							{cliente.nombre} {cliente.apellido}
						</span>
						<span className="block text-[11px] text-muted-foreground font-mono">
							ID: {cliente.id.substring(0, 8)}...
						</span>
					</div>
				</div>
			</TableCell>
			<TableCell className="py-4">
				<div className="flex items-center gap-2 text-muted-foreground font-semibold text-sm">
					<span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/10">
						<Phone className="h-3 w-3" />
					</span>
					<span className="group-hover:text-foreground transition-colors">{cliente.telefono}</span>
				</div>
			</TableCell>
			<TableCell className="py-4 max-w-xs truncate">
				<div className="flex items-center gap-2 text-muted-foreground text-sm">
					<span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/10 shrink-0">
						<MapPin className="h-3 w-3" />
					</span>
					<span
						className="truncate group-hover:text-foreground transition-colors"
						title={cliente.direccion}
					>
						{cliente.direccion}
					</span>
				</div>
			</TableCell>
			<TableCell className="text-right py-4 pr-8">
				<div className="flex items-center justify-end gap-2.5">
					<Button
						onClick={() => onEdit(cliente)}
						variant="ghost"
						size="icon"
						className="h-9 w-9 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-xl transition-all duration-200 border border-transparent hover:border-primary/10"
						title="Editar Cliente"
					>
						<Edit2 className="h-4 w-4" />
						<span className="sr-only">Editar</span>
					</Button>
					<Button
						onClick={() => onDelete(cliente)}
						variant="ghost"
						size="icon"
						className="h-9 w-9 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-xl transition-all duration-200 border border-transparent hover:border-destructive/10"
						title="Eliminar Cliente"
					>
						<Trash2 className="h-4 w-4" />
						<span className="sr-only">Eliminar</span>
					</Button>
				</div>
			</TableCell>
		</TableRow>
	)
}

/** Campo de formulario genérico (sin icono) */
function FormField({ id, label, value, error, placeholder, onChange }) {
	return (
		<div className="space-y-2">
			<Label
				htmlFor={id}
				className="text-xs font-bold uppercase text-muted-foreground tracking-wider"
			>
				{label}
			</Label>
			<Input
				id={id}
				value={value}
				onChange={onChange}
				placeholder={placeholder}
				className={`py-5 rounded-xl border focus-visible:ring-2 focus-visible:ring-offset-0 ${
					error
						? "border-destructive focus-visible:ring-destructive/30"
						: "focus-visible:ring-primary/20 focus-visible:border-primary"
				}`}
			/>
			{error && <FieldError message={error} />}
		</div>
	)
}

/** Mensaje de error bajo un input */
function FieldError({ message }) {
	return (
		<p className="text-xs text-destructive font-medium flex items-center gap-1">
			<AlertTriangle className="h-3.5 w-3.5 shrink-0" />
			{message}
		</p>
	)
}

/** Estado de carga con skeletons */
function LoadingSkeleton() {
	return (
		<div className="p-8 space-y-6">
			<div className="flex space-x-4 border-b pb-4">
				{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-8 w-1/4 rounded-lg" />)}
			</div>
			{[...Array(5)].map((_, i) => (
				<div key={i} className="flex space-x-4 py-3">
					<Skeleton className="h-12 w-full rounded-xl" />
				</div>
			))}
		</div>
	)
}

/** Estado de error en la query */
function ErrorState({ error, onRetry }) {
	return (
		<div className="flex flex-col items-center justify-center p-16 text-center">
			<div className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 text-destructive mb-4 animate-bounce">
				<AlertTriangle className="h-8 w-8" />
			</div>
			<h3 className="text-lg font-bold text-foreground">Error al cargar clientes</h3>
			<p className="text-sm text-muted-foreground max-w-sm mt-1.5">
				{error?.message || "No se pudo conectar con el servidor."}
			</p>
			<Button
				onClick={onRetry}
				variant="outline"
				className="mt-5 rounded-xl hover:bg-muted"
			>
				Reintentar Consulta
			</Button>
		</div>
	)
}

/** Estado vacío (sin clientes o sin resultados de búsqueda) */
function EmptyState({ searchQuery, onCreateClick }) {
	return (
		<div className="flex flex-col items-center justify-center p-20 text-center">
			<div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-tr from-primary/10 to-orange-400/5 text-primary border border-primary/10 mb-6 shadow-sm">
				<UserX className="h-10 w-10 animate-pulse" />
			</div>
			<h3 className="font-heading text-2xl font-extrabold tracking-tight text-foreground">
				{searchQuery ? "Sin coincidencias" : "Directorio de Clientes Vacío"}
			</h3>
			<p className="text-sm text-muted-foreground max-w-sm mt-2.5 mb-8">
				{searchQuery
					? "Prueba con otro término de búsqueda (nombre, teléfono o dirección)."
					: "Aún no has registrado clientes. Agrega uno para comenzar a gestionar tus ventas."}
			</p>
			{!searchQuery && (
				<Button
					onClick={onCreateClick}
					className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-6 py-5 rounded-xl shadow-md"
				>
					<Plus className="mr-2 h-4 w-4" />
					Registrar mi primer cliente
				</Button>
			)}
		</div>
	)
}
