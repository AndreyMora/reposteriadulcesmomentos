import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { InsumosPage } from "./Inventario/InsumosPage";
import { ProductosPage } from "./Inventario/ProductosPage";
import { RecetasPage } from "./Inventario/RecetasPage";

export function InventarioPage() {
  return (
    <div className="flex flex-col gap-4 p-6">
      <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min" >
      <div className="m-6">
        <h1 className="text-2xl font-semibold tracking-tight">Inventario</h1>
        <p className="text-sm text-muted-foreground">
          Gestión de insumos, productos y recetas.
        </p>
      </div>
      <Tabs defaultValue="insumos" className="m-6">
        <TabsList>
          <TabsTrigger value="insumos">Insumos</TabsTrigger>
          <TabsTrigger value="productos">Productos</TabsTrigger>
          <TabsTrigger value="recetas">Recetas</TabsTrigger>
        </TabsList>
        <TabsContent value="insumos">
          <InsumosPage />
        </TabsContent>
        <TabsContent value="productos">
          <ProductosPage />
        </TabsContent>
        <TabsContent value="recetas">
          <RecetasPage />
        </TabsContent>
      </Tabs>
      </div>
    </div>
  );
}