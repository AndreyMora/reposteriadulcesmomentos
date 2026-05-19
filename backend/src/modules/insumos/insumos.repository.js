const { Op } = require("sequelize");
const { Insumo, Proveedor } = require("../../database/models");
const BaseRepository = require("../_shared/crud/base.repository");

class InsumosRepository extends BaseRepository {
	constructor() {
		super(Insumo);
	}

	findAll(options = {}) {
		return this.model.findAll({
		include: [{ model: Proveedor, as: "proveedor" }],
		...options,
		});
	}

	findById(id, options = {}) {
		return this.model.findByPk(id, {
		include: [{ model: Proveedor, as: "proveedor" }],
		...options,
		});
	}

	searchByName(search, options = {}) {
		return this.model.findAll({
		where: {
			nombre: {
			[Op.like]: `%${search}%`,   // <- cambiar iLike por like
			},
		},
		include: [{ model: Proveedor, as: "proveedor" }],
		...options,
		});
	}
	}

module.exports = InsumosRepository;
