const BaseRepository = require("../_shared/crud/base.repository");
const { Pedido, DetallePedido, Cliente, User, Producto, sequelize } = require("../../database/models");

class PedidoRepository extends BaseRepository {
	constructor() {
		super(Pedido);
	}

	findAll(options = {}) {
		return this.model.findAll({
			include: [
				{ model: Cliente, as: "cliente" },
				{ model: User, as: "user" },
				{
					model: DetallePedido,
					as: "detallePedido",
					include: [{ model: Producto, as: "producto" }],
				},
			],
			order: [["fechaPedido", "DESC"]],
			...options,
		});
	}

	findById(id, options = {}) {
		return this.model.findByPk(id, {
			include: [
				{ model: Cliente, as: "cliente" },
				{ model: User, as: "user" },
				{
					model: DetallePedido,
					as: "detallePedido",
					include: [{ model: Producto, as: "producto" }],
				},
			],
			...options,
		});
	}

	async createPedidoConDetalles(pedidoData, detalles) {
		const t = await sequelize.transaction();
		try {
			const nuevoPedido = await this.model.create(pedidoData, { transaction: t });

			for (const detalle of detalles) {
				await DetallePedido.create(
					{
						pedidoId: nuevoPedido.id,
						productoId: detalle.productoId,
						cantidad: detalle.cantidad,
						precioUnitario: detalle.precioUnitario,
						subTotal: Number(detalle.cantidad) * Number(detalle.precioUnitario),
					},
					{ transaction: t },
				);
			}

			await t.commit();
			return this.findById(nuevoPedido.id);
		} catch (error) {
			await t.rollback();
			throw error;
		}
	}

	async updatePedidoConDetalles(id, pedidoData, detalles) {
		const t = await sequelize.transaction();
		try {
			await this.model.update(pedidoData, { where: { id }, transaction: t });

			await DetallePedido.destroy({ where: { pedidoId: id }, transaction: t });

			for (const detalle of detalles) {
				await DetallePedido.create(
					{
						pedidoId: id,
						productoId: detalle.productoId,
						cantidad: detalle.cantidad,
						precioUnitario: detalle.precioUnitario,
						subTotal: Number(detalle.cantidad) * Number(detalle.precioUnitario),
					},
					{ transaction: t },
				);
			}

			await t.commit();
			return this.findById(id);
		} catch (error) {
			await t.rollback();
			throw error;
		}
	}
}

module.exports = PedidoRepository;