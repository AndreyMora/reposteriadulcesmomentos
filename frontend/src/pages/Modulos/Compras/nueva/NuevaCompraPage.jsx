import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCompras } from '@/hooks/useCompras';
import { useProveedores } from '@/hooks/useProveedores';
import { useInsumos } from '@/hooks/useInsumos';
import { Trash2, PlusCircle, Save, ArrowLeft, ShoppingBag } from 'lucide-react';

export function NuevaCompraPage() {
    const navigate = useNavigate();
    const { createCompraMutation } = useCompras();

    // 1. Obtener Proveedores reales
    const { proveedores = [], isLoading: loadingProv } = useProveedores();

    // 2. Obtener Insumos reales
    const { insumos: insumosDisponibles = [], isLoading: loadingIns } = useInsumos();

    const [compra, setCompra] = useState({
        proveedorId: '',
        fecha: new Date().toISOString().split('T')[0],
        estado: 'completada'
    });

    const [detalles, setDetalles] = useState([]);

    const agregarInsumo = () => {
        setDetalles([...detalles, { insumoId: '', cantidad: 1, precioUnitario: 0 }]);
    };

    const actualizarDetalle = (index, campo, valor) => {
        const nuevosDetalles = [...detalles];
        nuevosDetalles[index][campo] = valor;
        setDetalles(nuevosDetalles);
    };

    const eliminarDetalle = (index) => {
        setDetalles(detalles.filter((_, i) => i !== index));
    };

    const totalCalculado = detalles.reduce((acc, item) => {
        return acc + (Number(item.cantidad || 0) * Number(item.precioUnitario || 0));
    }, 0);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (detalles.length === 0) return alert('Debes agregar al menos un insumo a la compra.');
        
        const payload = {
            ...compra,
            fecha: new Date(compra.fecha).toISOString(),
            detalles: detalles.map(d => ({
                ...d,
                cantidad: Number(d.cantidad),
                precioUnitario: Number(d.precioUnitario)
            }))
        };

        createCompraMutation.mutate(payload, {
            onSuccess: () => navigate('/dashboard/compras'),
            onError: (error) => alert(`Error al guardar: ${error.response?.data?.message || 'Revisa la consola'}`)
        });
    };

    return (
        <div className="flex flex-col gap-6 p-6 max-w-5xl mx-auto w-full">
            {/* Encabezado */}
            <div className="flex items-center gap-4">
                <button 
                    onClick={() => navigate('/dashboard/compras')}
                    className="p-2 hover:bg-muted rounded-full transition-colors"
                >
                    <ArrowLeft className="w-5 h-5 text-muted-foreground" />
                </button>
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-primary/10 rounded-lg">
                        <ShoppingBag className="w-6 h-6 text-primary" />
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight">Registrar Nueva Compra</h1>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                
                {/* TARJETA 1: Datos Generales */}
                <div className="rounded-xl border bg-card text-card-foreground shadow-sm overflow-hidden">
                    <div className="flex flex-col space-y-1.5 p-6 border-b border-border/50 bg-muted/20">
                        <h3 className="font-semibold leading-none tracking-tight">Datos del Proveedor</h3>
                        <p className="text-sm text-muted-foreground">Información general de la factura de compra.</p>
                    </div>
                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none">Proveedor</label>
                            <select 
                                required
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                value={compra.proveedorId}
                                onChange={(e) => setCompra({...compra, proveedorId: e.target.value})}
                            >
                                <option value="">Seleccione un proveedor...</option>
                                {!loadingProv && proveedores?.map(p => (
                                    <option key={p.id} value={p.id}>{p.nombre}</option>
                                ))}
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none">Fecha de Emisión</label>
                            <input 
                                type="date" required
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                value={compra.fecha}
                                onChange={(e) => setCompra({...compra, fecha: e.target.value})}
                            />
                        </div>
                    </div>
                </div>

                {/* TARJETA 2: Detalle de Insumos */}
                <div className="rounded-xl border bg-card text-card-foreground shadow-sm overflow-hidden">
                    <div className="flex items-center justify-between p-6 border-b border-border/50 bg-muted/20">
                        <div className="space-y-1.5">
                            <h3 className="font-semibold leading-none tracking-tight">Insumos Adquiridos</h3>
                            <p className="text-sm text-muted-foreground">Agrega los productos que ingresarán al inventario.</p>
                        </div>
                        <button 
                            type="button" 
                            onClick={agregarInsumo} 
                            className="flex items-center gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/80 px-4 py-2 rounded-md text-sm font-medium transition-colors"
                        >
                            <PlusCircle className="w-4 h-4" />
                            Agregar Fila
                        </button>
                    </div>
                    
                    <div className="p-6 space-y-4">
                        {detalles.length === 0 ? (
                            <div className="text-center py-8 text-muted-foreground border-2 border-dashed rounded-lg">
                                No has agregado ningún insumo a esta compra.
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {detalles.map((detalle, index) => (
                                    <div key={index} className="flex flex-col md:flex-row gap-4 items-end p-4 border rounded-lg bg-muted/10 relative group">
                                        <div className="w-full md:w-5/12 space-y-2">
                                            <label className="text-xs font-medium text-muted-foreground">Insumo</label>
                                            <select 
                                                required 
                                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                                value={detalle.insumoId}
                                                onChange={(e) => actualizarDetalle(index, 'insumoId', e.target.value)}
                                            >
                                                <option value="">Seleccione insumo...</option>
                                                {!loadingIns && insumosDisponibles?.map(ins => (
                                                    <option key={ins.id} value={ins.id}>{ins.nombre}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="w-full md:w-2/12 space-y-2">
                                            <label className="text-xs font-medium text-muted-foreground">Cantidad</label>
                                            <input 
                                                type="number" min="0.01" step="0.01" required
                                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                                value={detalle.cantidad}
                                                onChange={(e) => actualizarDetalle(index, 'cantidad', e.target.value)}
                                            />
                                        </div>
                                        <div className="w-full md:w-3/12 space-y-2">
                                            <label className="text-xs font-medium text-muted-foreground">Precio Unitario (Q)</label>
                                            <input 
                                                type="number" min="0" step="0.01" required 
                                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                                value={detalle.precioUnitario}
                                                onChange={(e) => actualizarDetalle(index, 'precioUnitario', e.target.value)}
                                            />
                                        </div>
                                        <div className="w-full md:w-2/12 space-y-2">
                                            <label className="text-xs font-medium text-muted-foreground">Subtotal</label>
                                            <div className="flex h-10 w-full items-center px-3 font-semibold text-primary bg-primary/5 rounded-md border border-primary/20">
                                                Q {(Number(detalle.cantidad) * Number(detalle.precioUnitario)).toFixed(2)}
                                            </div>
                                        </div>
                                        
                                        <button 
                                            type="button" 
                                            onClick={() => eliminarDetalle(index)} 
                                            className="absolute -right-3 -top-3 md:relative md:right-0 md:top-0 p-2 bg-destructive/10 text-destructive hover:bg-destructive hover:text-destructive-foreground rounded-md transition-colors"
                                            title="Eliminar fila"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="flex justify-end pt-4 border-t mt-6">
                            <div className="flex items-center gap-4 bg-primary text-primary-foreground px-6 py-3 rounded-lg shadow-md">
                                <span className="text-lg font-medium opacity-80">Total de Factura:</span>
                                <span className="text-2xl font-bold tracking-tight">Q {totalCalculado.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Acciones */}
                <div className="flex justify-end gap-4 mt-2">
                    <button 
                        type="button" 
                        onClick={() => navigate('/dashboard/compras')} 
                        className="px-6 py-2 border border-input bg-background hover:bg-accent hover:text-accent-foreground rounded-md text-sm font-medium transition-colors"
                    >
                        Cancelar
                    </button>
                    <button 
                        type="submit" 
                        disabled={createCompraMutation.isPending}
                        className="flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md text-sm font-medium disabled:opacity-50 transition-colors shadow-sm"
                    >
                        <Save className="w-4 h-4" />
                        {createCompraMutation.isPending ? 'Guardando compra...' : 'Guardar y Actualizar Stock'}
                    </button>
                </div>
            </form>
        </div>
    );
}