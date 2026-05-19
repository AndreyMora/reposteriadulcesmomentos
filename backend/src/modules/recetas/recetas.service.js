const BaseService = require("../_shared/crud/base.service");
const HttpError = require("../../utils/http-error");
const RecetasRepository = require("./recetas.repository");

class RecetasService extends BaseService {
	constructor() {
		super(new RecetasRepository());
	}

	async create(payload) {
		if (!payload.nombre) {
			throw new HttpError(400, "El nombre de la receta es requerido");
		}

		if (!payload.descripcion) {
			throw new HttpError(400, "La descripción de la receta es requerida");
		}

		if (!Array.isArray(payload.insumos) || payload.insumos.length === 0) {
			throw new HttpError(400, "La receta debe contener al menos un insumo");
		}

		payload.insumos = payload.insumos.map((item) => {
			if (!item.insumoId) {
				throw new HttpError(400, "Cada insumo debe tener un id válido");
			}

			if (item.cantidadReq == null || item.cantidadReq === "" || Number.isNaN(Number(item.cantidadReq))) {
				throw new HttpError(400, "La cantidad requerida debe ser un número válido");
			}

			if (item.unidadMedida == null || item.unidadMedida === "" || Number.isNaN(Number(item.unidadMedida))) {
				throw new HttpError(400, "La unidad de medida de la receta debe ser un número válido en gramos");
			}

			return {
				...item,
				cantidadReq: Number(item.cantidadReq),
				unidadMedida: Number(item.unidadMedida),
			};
		});

		return this.repository.createWithInsumos(payload);
	}

	async update(id, payload) {
		if (!payload.nombre) {
			throw new HttpError(400, "El nombre de la receta es requerido");
		}

		if (!payload.descripcion) {
			throw new HttpError(400, "La descripción de la receta es requerida");
		}

		if (!Array.isArray(payload.insumos) || payload.insumos.length === 0) {
			throw new HttpError(400, "La receta debe contener al menos un insumo");
		}

		payload.insumos = payload.insumos.map((item) => {
			if (!item.insumoId) {
				throw new HttpError(400, "Cada insumo debe tener un id válido");
			}

			if (item.cantidadReq == null || item.cantidadReq === "" || Number.isNaN(Number(item.cantidadReq))) {
				throw new HttpError(400, "La cantidad requerida debe ser un número válido");
			}

			if (item.unidadMedida == null || item.unidadMedida === "" || Number.isNaN(Number(item.unidadMedida))) {
				throw new HttpError(400, "La unidad de medida de la receta debe ser un número válido en gramos");
			}

			return {
				...item,
				cantidadReq: Number(item.cantidadReq),
				unidadMedida: Number(item.unidadMedida),
			};
		});

		return this.repository.updateWithInsumos(id, payload);
	}
}

module.exports = RecetasService;
