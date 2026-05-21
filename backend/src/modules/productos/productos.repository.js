const { Producto, Receta, Categoria, Insumo } = require("../../database/models");
const BaseRepository = require("../_shared/crud/base.repository");

class ProductosRepository extends BaseRepository {
	constructor() {
		super(Producto);
	}

	findAll(options = {}) {
		return this.model.findAll({
			include: [
				{ model: Receta, as: "receta" },
				{ model: Categoria, as: "categoria" },
			],
			...options,
		});
	}

	findById(id, options = {}) {
		return this.model.findByPk(id, {
			include: [
				{ model: Receta, as: "receta" },
				{ model: Categoria, as: "categoria" },
			],
			...options,
		});
	}

	findRecipeWithInsumos(recetaId) {
		return Receta.findByPk(recetaId, {
			include: [
				{
					model: Insumo,
					as: "insumos",
					through: { attributes: ["cantidadReq", "unidadMedida", "tipoUnidad"] },
				},
			],
		});
	}
}

module.exports = ProductosRepository;
