const BaseService = require("../_shared/crud/base.service");
const HttpError = require("../../utils/http-error");
const RecetasRepository = require("./recetas.repository");
const { Insumo } = require("../../database/models");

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

		if (!payload.cantidad || payload.cantidad < 1) {
			throw new HttpError(400, "La cantidad debe ser al menos 1");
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
				throw new HttpError(400, "La unidad de medida de la receta debe ser un número válido");
			}

			return {
				...item,
				cantidadReq: Number(item.cantidadReq),
				unidadMedida: Number(item.unidadMedida),
			};
		});

		const receta = await this.repository.createWithInsumos(payload);
		await this._deductInventory(payload.insumos, payload.cantidad);
		return receta;
	}

	async update(id, payload) {
		if (!payload.nombre) {
			throw new HttpError(400, "El nombre de la receta es requerido");
		}

		if (!payload.descripcion) {
			throw new HttpError(400, "La descripción de la receta es requerida");
		}

		if (!payload.cantidad || payload.cantidad < 1) {
			throw new HttpError(400, "La cantidad debe ser al menos 1");
		}

		if (!Array.isArray(payload.insumos) || payload.insumos.length === 0) {
			throw new HttpError(400, "La receta debe contener al menos un insumo");
		}

		const existingReceta = await this.repository.findById(id);
		if (!existingReceta) {
			throw new HttpError(404, "Receta no encontrada");
		}

		const oldCantidad = existingReceta.cantidad ?? 1;

		payload.insumos = payload.insumos.map((item) => {
			if (!item.insumoId) {
				throw new HttpError(400, "Cada insumo debe tener un id válido");
			}

			if (item.cantidadReq == null || item.cantidadReq === "" || Number.isNaN(Number(item.cantidadReq))) {
				throw new HttpError(400, "La cantidad requerida debe ser un número válido");
			}

			if (item.unidadMedida == null || item.unidadMedida === "" || Number.isNaN(Number(item.unidadMedida))) {
				throw new HttpError(400, "La unidad de medida de la receta debe ser un número válido");
			}

			return {
				...item,
				cantidadReq: Number(item.cantidadReq),
				unidadMedida: Number(item.unidadMedida),
			};
		});

		const receta = await this.repository.updateWithInsumos(id, payload);
		const newCantidad = Number(payload.cantidad);

		// Restaurar stock de insumos eliminados
		for (const oldItem of existingReceta.insumos || []) {
			const ri = oldItem.RecetaInsumo;
			const stillPresent = payload.insumos.some((i) => i.insumoId === oldItem.id);
			if (!stillPresent) {
				const oldTotal = Number(ri?.cantidadReq ?? 0) * oldCantidad;
				const insumo = await Insumo.findByPk(oldItem.id);
				if (insumo) {
					await insumo.update({
						stockActual: (insumo.stockActual || 0) + Math.floor(oldTotal),
					});
				}
			}
		}

		// Ajustar stock por diferencia (delta) en insumos existentes o nuevos
		for (const newItem of payload.insumos) {
			const oldItem = existingReceta.insumos?.find((i) => i.id === newItem.insumoId);
			const oldTotal = oldItem
				? Number(oldItem.RecetaInsumo?.cantidadReq ?? 0) * oldCantidad
				: 0;
			const newTotal = Number(newItem.cantidadReq) * newCantidad;
			const delta = newTotal - oldTotal;

			if (delta === 0) continue;

			const insumo = await Insumo.findByPk(newItem.insumoId);
			if (!insumo) continue;

			if (delta > 0) {
				await insumo.update({
					stockActual: Math.max(0, (insumo.stockActual || 0) - Math.ceil(delta)),
				});
			} else {
				await insumo.update({
					stockActual: (insumo.stockActual || 0) + Math.floor(Math.abs(delta)),
				});
			}
		}

		return receta;
	}

	async _deductInventory(insumos, cantidad = 1) {
		for (const item of insumos) {
			const insumo = await Insumo.findByPk(item.insumoId);
			if (!insumo) {
				continue;
			}

			const cantidadADescontar = Math.ceil(Number(item.cantidadReq) * cantidad);
			const nuevoStock = Math.max(0, (insumo.stockActual || 0) - cantidadADescontar);
			
			await insumo.update({
				stockActual: nuevoStock,
			});
		}
	}
}

module.exports = RecetasService;
