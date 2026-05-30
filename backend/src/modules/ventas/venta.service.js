const BaseService = require("../_shared/crud/base.service");
const HttpError = require("../../utils/http-error");
const VentaRepository = require("./venta.repository");
const { sequelize, Producto } = require("../../database/models");

class VentaService extends BaseService {
    constructor(){
        super(new VentaRepository());
    }

    async list(){
        const ventas = await this.repository.findAllWithDetails();
        return ventas;
    }

    async getById(id){
        const venta = await this.repository.findByIdWithDetails(id);
        if (!venta) {
            throw new HttpError(404, "Venta no encontrada");
        }
        return venta;
    }

    async create(payload, userId) {
        if (!payload.clienteId) {
            throw new HttpError(400, "El clienteId es obligatorio");
        }
        if (!userId) {
            throw new HttpError(401, "No se pudo identificar al usuario autenticado");
        }
        if (!payload.detalles || !Array.isArray(payload.detalles) || payload.detalles.length === 0) {
            throw new HttpError(400, "La venta debe contener al menos un detalle de producto");
        }
        if (!payload.metodoId) {
            throw new HttpError(400, "El método de pago es obligatorio");
        }

        const transaction = await sequelize.transaction();
        let venta;

        try {
            // 1. Calcular el total acumulando los subtotales de cada producto
            let totalCalculado = 0;
            const detallesToInsert = [];

            for (const item of payload.detalles) {
                if (!item.productoId || !item.cantidad || !item.precioUnitario) {
                    throw new HttpError(400, "Cada detalle debe contener productoId, cantidad y precioUnitario");
                }
                const subtotal = Number(item.cantidad) * Number(item.precioUnitario);
                totalCalculado += subtotal;

                detallesToInsert.push({
                    productoId: item.productoId,
                    cantidad: item.cantidad,
                    precioUnitario: item.precioUnitario,
                    subtotal: subtotal
                });
            }

            // APLICAR DESCUENTO SI EXISTE
            if (payload.descuento && payload.descuento > 0) {
                const discountAmount = totalCalculado * (Number(payload.descuento) / 100);
                totalCalculado -= discountAmount;
            }

            // APLICAR IVA SI EXISTE (por ejemplo 16%)
            if (payload.aplicarIva) {
                const tax = totalCalculado * 0.16;
                totalCalculado += tax;
            }

            // Redondear a 2 decimales
            totalCalculado = Math.round((totalCalculado + Number.EPSILON) * 100) / 100;

            // 2. Crear la cabecera de la Venta
            venta = await this.repository.createVenta({
                clienteId: payload.clienteId,
                userId: userId,
                fecha: new Date(),
                total: totalCalculado,
                estado: payload.estado || 'completada'
            }, { transaction });

            // 3. Crear los detalles de la venta y actualizar inventario (stock)
            for (const detalle of detallesToInsert) {
                const product = await Producto.findByPk(detalle.productoId, { transaction });
                if (!product) {
                    throw new HttpError(404, "Producto no encontrado");
                }

                if (product.cantidad < detalle.cantidad) {
                    throw new HttpError(400, `Stock insuficiente para "${product.nombre}". Disponible: ${product.cantidad}, Solicitado: ${detalle.cantidad}`);
                }

                // Descontar cantidad del inventario
                product.cantidad -= detalle.cantidad;
                await product.save({ transaction });

                await this.repository.createDetalle({
                    ventaId: venta.id,
                    productoId: detalle.productoId,
                    cantidad: detalle.cantidad,
                    precioUnitario: detalle.precioUnitario,
                    subtotal: detalle.subtotal
                }, { transaction });
            }

            // 4. Registrar el pago
            await this.repository.createPago({
                ventaId: venta.id,
                metodoId: payload.metodoId,
                monto: totalCalculado,
                fechaPago: new Date()
            }, { transaction });

            // 4.5 Generar Comprobante secuencial
            const nextNumero = await this.repository.getNextComprobanteNumero({ transaction });
            await this.repository.createComprobante({
                ventaId: venta.id,
                clienteId: payload.clienteId,
                tipo: payload.aplicarIva ? "Factura" : "Comprobante",
                numero: nextNumero,
                fechaEmision: new Date(),
                total: totalCalculado
            }, { transaction });

            await transaction.commit();

        } catch (error) {
            if (transaction && !transaction.finished) {
                await transaction.rollback();
            }
            throw error;
        }

        // 5. Devolver la venta creada con todo su detalle eager-loaded
        return await this.repository.findByIdWithDetails(venta.id);
    }
}

module.exports = VentaService;