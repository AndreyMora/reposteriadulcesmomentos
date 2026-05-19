const { Receta, Insumo, RecetaInsumo } = require("../../database/models");
const BaseRepository = require("../_shared/crud/base.repository");

class RecetasRepository extends BaseRepository {
	constructor() {
		super(Receta);
	}

	findAll(options = {}) {
		return this.model.findAll({
			include: [
				{
					model: Insumo,
					as: "insumos",
					through: { attributes: ["cantidadReq", "unidadMedida"] },
				},
			],
			...options,
		});
	}

	findById(id, options = {}) {
		return this.model.findByPk(id, {
			include: [
				{
					model: Insumo,
					as: "insumos",
					through: { attributes: ["cantidadReq", "unidadMedida"] },
				},
			],
			...options,
		});
	}

	async createWithInsumos(payload) {
		const receta = await this.model.create({
			nombre: payload.nombre,
			descripcion: payload.descripcion,
		});

		if (Array.isArray(payload.insumos) && payload.insumos.length > 0) {
			await RecetaInsumo.bulkCreate(
				payload.insumos.map((item) => ({
					recetaId: receta.id,
					insumoId: item.insumoId,
					cantidadReq: item.cantidadReq,
					unidadMedida: item.unidadMedida,
				})),
			);
		}

		return this.findById(receta.id);
	}

	async updateWithInsumos(id, payload) {
		const receta = await this.updateById(id, {
			nombre: payload.nombre,
			descripcion: payload.descripcion,
		});

		if (!receta) {
			return null;
		}

		await RecetaInsumo.destroy({ where: { recetaId: id } });

		if (Array.isArray(payload.insumos) && payload.insumos.length > 0) {
			await RecetaInsumo.bulkCreate(
				payload.insumos.map((item) => ({
					recetaId: id,
					insumoId: item.insumoId,
					cantidadReq: item.cantidadReq,
					unidadMedida: item.unidadMedida,
				})),
			);
		}

		return this.findById(id);
	}
}

module.exports = RecetasRepository;
