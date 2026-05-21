const BaseService = require("../_shared/crud/base.service");
const HttpError = require("../../utils/http-error");
const InsumosRepository = require("./insumos.repository");

class InsumosService extends BaseService {
	constructor() {
		super(new InsumosRepository());
	}

	async list(query) {
		if (query?.search) {
			return this.repository.searchByName(query.search);
		}

		return this.repository.findAll();
	}

	async create(payload) {
		console.log("payload recibido:", payload);

		if (!payload.nombre) {
			throw new HttpError(400, "El nombre del insumo es requerido");
		}

		if (payload.stockActual == null || payload.stockMin == null) {
			throw new HttpError(400, "Stock actual y stock mínimo son obligatorios");
		}

		if (payload.unidadMedida == null || payload.unidadMedida === "" || Number.isNaN(Number(payload.unidadMedida))) {
			throw new HttpError(400, "La unidad de medida debe ser un número válido");
		}

		if (!payload.tipoUnidad) {
			throw new HttpError(400, "El tipo de unidad es requerido");
		}

		if (payload.costoRef == null) {
			throw new HttpError(400, "El costo de referencia es requerido");
		}

		if (payload.activo == null) {
			throw new HttpError(400, "El estado activo es obligatorio");
		}

		if (!payload.proveedorId) {
			throw new HttpError(400, "El proveedor es obligatorio");
		}

		payload.unidadMedida = Number(payload.unidadMedida);

		return this.repository.create(payload);
	}

	async update(id, payload) {
		if ("nombre" in payload && (payload.nombre === "" || payload.nombre == null)) {
			throw new HttpError(400, "El nombre del insumo es requerido");
		}

		if (payload.unidadMedida != null && payload.unidadMedida !== "" && Number.isNaN(Number(payload.unidadMedida))) {
			throw new HttpError(400, "La unidad de medida debe ser un número válido");
		}

		if (payload.unidadMedida != null) {
			payload.unidadMedida = Number(payload.unidadMedida);
		}

		if (payload.tipoUnidad != null && payload.tipoUnidad === "") {
			throw new HttpError(400, "El tipo de unidad no puede estar vacío");
		}

		return super.update(id, payload);
	}
}

module.exports = InsumosService;
