const BaseService = require("../_shared/crud/base.service");
const HttpError = require("../../utils/http-error");
const CompraRepository = require("./compra.repository");

class CompraService extends BaseService {
    constructor() {
        super(new CompraRepository());
    }

    async create(payload) {
        const { proveedorId, userId, fecha, estado, detalles } = payload;

        if (!proveedorId) throw new HttpError(400, "El proveedor es obligatorio.");
        if (!userId) throw new HttpError(400, "El usuario es obligatorio.");
        if (!detalles || detalles.length === 0) {
            throw new HttpError(400, "Debe registrar al menos un insumo en la compra.");
        }

        // Calculamos el total de la factura sumando los subtotales de cada fila
        let totalCalculado = 0;
        for (const item of detalles) {
            if (!item.insumoId || !item.cantidad || item.precioUnitario == null) {
                throw new HttpError(400, "Faltan datos en el detalle de la compra.");
            }
            totalCalculado += Number(item.cantidad) * Number(item.precioUnitario);
        }

        const compraData = {
            proveedorId,
            userId,
            fecha: fecha || new Date(),
            total: totalCalculado,
            estado: estado || 'completada' // Por defecto completada para que afecte inventario
        };

        try {
            return await this.repository.createCompraConDetalles(compraData, detalles);
        } catch (error) {
            throw new HttpError(400, error.message);
        }
    }
}

module.exports = CompraService;
