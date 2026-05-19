const { Producto, Receta, Categoria } = require("../../database/models");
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
}

module.exports = ProductosRepository;
