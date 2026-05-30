const BaseRepository = require("../_shared/crud/base.repository");
const { Compra, DetalleCompra, Proveedor, User, Insumo, sequelize } = require("../../database/models");

class CompraRepository extends BaseRepository {
    constructor() {
        super(Compra);
    }

    // Sobrescribimos para traer la compra con todo su detalle e información relacionada
    findAll(options = {}) {
        return this.model.findAll({
            include: [
                { model: Proveedor, as: "proveedor" },
                { model: User, as: "user" },
                {
                    model: DetalleCompra,
                    as: "detalleCompra",
                    include: [{ model: Insumo, as: "insumo" }]
                }
            ],
            order: [["fecha", "DESC"]],
            ...options,
        });
    }

    findById(id, options = {}) {
        return this.model.findByPk(id, {
            include: [
                { model: Proveedor, as: "proveedor" },
                { model: User, as: "user" },
                {
                    model: DetalleCompra,
                    as: "detalleCompra",
                    include: [{ model: Insumo, as: "insumo" }]
                }
            ],
            ...options,
        });
    }

    /**
     * Crea la compra y sus detalles. Actualiza el inventario automáticamente
     */
    async createCompraConDetalles(compraData, detalles) {
        const t = await sequelize.transaction();
        try {
            // 1. Crear cabecera de la compra
            const nuevaCompra = await this.model.create(compraData, { transaction: t });

            // 2. Crear los detalles de la compra
            for (const detalle of detalles) {
                await DetalleCompra.create({
                    compraId: nuevaCompra.id,
                    insumoId: detalle.insumoId,
                    cantidad: detalle.cantidad,
                    precioUnitario: detalle.precioUnitario,
                    subtotal: Number(detalle.cantidad) * Number(detalle.precioUnitario)
                }, { transaction: t });

                // 3. Si la compra está 'completada', sumamos al stock del insumo
                if (compraData.estado === 'completada') {
                    const insumo = await Insumo.findByPk(detalle.insumoId, { transaction: t });
                    if (!insumo) {
                        throw new Error(`El insumo con ID ${detalle.insumoId} no existe.`);
                    }
                    const nuevoStock = Number(insumo.stockActual) + Number(detalle.cantidad);
                    await insumo.update({ stockActual: nuevoStock }, { transaction: t });
                }
            }

            await t.commit();
            return await this.findById(nuevaCompra.id);
        } catch (error) {
            await t.rollback();
            throw error;
        }
    }
}

module.exports = CompraRepository;
