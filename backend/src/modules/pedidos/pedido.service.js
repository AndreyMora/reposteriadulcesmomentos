const BaseService = require("../_shared/crud/base.service");
const HttpError = require("../../utils/http-error");
const PedidoRepository = require("./pedido.repository");

class PedidoService extends BaseService {
	constructor() {
		super(new PedidoRepository());
	}

	validateDetalles(detalles) {
		if (!detalles || detalles.length === 0) {
			throw new HttpError(400, "Debe registrar al menos un producto en el pedido.");
		}

		for (const item of detalles) {
			if (!item.productoId) {
				throw new HttpError(400, "Falta el producto en un detalle del pedido.");
			}
			if (!item.cantidad || item.cantidad <= 0) {
				throw new HttpError(400, "La cantidad debe ser mayor a 0.");
			}
			if (item.precioUnitario == null || item.precioUnitario < 0) {
				throw new HttpError(400, "El precio unitario es obligatorio.");
			}
		}
	}

	async create(payload) {
		const { clienteId, userId, fechaPedido, fechaEntrega, estado, notas, detalles } = payload;

		if (!clienteId) throw new HttpError(400, "El cliente es obligatorio.");
		if (!userId) throw new HttpError(400, "El usuario es obligatorio.");
		if (!fechaPedido) throw new HttpError(400, "La fecha del pedido es obligatoria.");
		if (!fechaEntrega) throw new HttpError(400, "La fecha de entrega es obligatoria.");

		this.validateDetalles(detalles);

		let totalCalculado = 0;
		for (const item of detalles) {
			totalCalculado += Number(item.cantidad) * Number(item.precioUnitario);
		}

		const pedidoData = {
			clienteId,
			userId,
			fechaPedido,
			fechaEntrega,
			total: totalCalculado,
			estado: estado || "pendiente",
			notas: notas || null,
		};

		try {
			return await this.repository.createPedidoConDetalles(pedidoData, detalles);
		} catch (error) {
			throw new HttpError(400, error.message);
		}
	}

	async update(id, payload) {
		const pedido = await this.repository.findById(id);
		if (!pedido) throw new HttpError(404, "Pedido no encontrado");

		const { detalles, ...pedidoData } = payload;

		if (detalles) {
			this.validateDetalles(detalles);

			let totalCalculado = 0;
			for (const item of detalles) {
				totalCalculado += Number(item.cantidad) * Number(item.precioUnitario);
			}
			pedidoData.total = totalCalculado;

			try {
				return await this.repository.updatePedidoConDetalles(id, pedidoData, detalles);
			} catch (error) {
				throw new HttpError(400, error.message);
			}
		}

		return this.repository.updateById(id, pedidoData);
	}
}

module.exports = PedidoService;