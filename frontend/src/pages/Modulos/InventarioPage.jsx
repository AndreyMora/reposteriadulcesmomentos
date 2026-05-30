import { Outlet } from "react-router-dom"

export function InventarioPage() {
  return (
    <div className="flex flex-col gap-4 p-6">
      <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min">
        <div className="m-6">
          <h1 className="text-2xl font-semibold tracking-tight">Inventario</h1>
          <p className="text-sm text-muted-foreground">
            Gestión de insumos, productos y recetas.
          </p>
        </div>
        <div className="m-6">
          <Outlet />
        </div>
      </div>
    </div>
  )
}