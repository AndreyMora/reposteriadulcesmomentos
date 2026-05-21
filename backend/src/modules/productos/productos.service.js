const BaseService = require("../_shared/crud/base.service");
const HttpError = require("../../utils/http-error");
const ProductosRepository = require("./productos.repository");
const { Categoria } = require("../../database/models");

class ProductosService extends BaseService {
	constructor() {
		super(new ProductosRepository());
	}

	async create(payload) {
		if (!payload.nombre) {
			throw new HttpError(400, "El nombre del producto es requerido");
		}

		if (!payload.descripcion) {
			throw new HttpError(400, "La descripción del producto es requerida");
		}

		if (!payload.precio_venta && payload.precio_venta !== 0) {
			throw new HttpError(400, "El precio de venta es requerido");
		}

		if (!payload.recetaId) {
			throw new HttpError(400, "La receta es obligatoria para crear el producto");
		}

		if (!payload.cantidad || payload.cantidad < 1) {
			throw new HttpError(400, "La cantidad del producto debe ser al menos 1");
		}

		const receta = await this.repository.findRecipeWithInsumos(payload.recetaId);
		if (!receta) {
			throw new HttpError(400, "Receta no encontrada");
		}

		// Validar stock suficiente para cada insumo
		const cantidad = Number(payload.cantidad);
		for (const insumo of receta.insumos || []) {
			const ri = insumo.RecetaInsumo;
			const cantidadReq = Number(ri?.cantidadReq ?? 0);
			const totalNeeded = Math.ceil(cantidadReq * cantidad);
			const stockActual = Number(insumo.stockActual ?? 0);

			if (stockActual < totalNeeded) {
				throw new HttpError(
					400,
					`Stock insuficiente para "${insumo.nombre}": necesita ${totalNeeded}, disponible ${stockActual}`,
				);
			}
		}

		// Descontar stock de cada insumo
		for (const insumo of receta.insumos || []) {
			const ri = insumo.RecetaInsumo;
			const cantidadReq = Number(ri?.cantidadReq ?? 0);
			const totalNeeded = Math.ceil(cantidadReq * cantidad);

			await insumo.update({
				stockActual: Math.max(0, (insumo.stockActual || 0) - totalNeeded),
			});
		}

		let categoriaId = payload.categoriaId;
		if (!categoriaId) {
			const [categoria] = await Categoria.findOrCreate({
				where: { nombre: "Sin categoría" },
				defaults: { descripcion: "Categoría generada automáticamente" },
			});
			categoriaId = categoria.id;
		}

		return this.repository.create({
			...payload,
			cantidad,
			categoriaId,
			activo: true,
		});
	}

	async update(id, payload) {
		if (!payload.nombre) {
			throw new HttpError(400, "El nombre del producto es requerido");
		}

		if (!payload.descripcion) {
			throw new HttpError(400, "La descripción del producto es requerida");
		}

		if (!payload.precio_venta && payload.precio_venta !== 0) {
			throw new HttpError(400, "El precio de venta es requerido");
		}

		if (!payload.recetaId) {
			throw new HttpError(400, "La receta es obligatoria");
		}

		if (!payload.cantidad || payload.cantidad < 1) {
			throw new HttpError(400, "La cantidad del producto debe ser al menos 1");
		}

		const existing = await this.repository.findById(id);
		if (!existing) {
			throw new HttpError(404, "Producto no encontrado");
		}

		const newReceta = await this.repository.findRecipeWithInsumos(payload.recetaId);
		if (!newReceta) {
			throw new HttpError(400, "Receta no encontrada");
		}

		const oldCantidad = Number(existing.cantidad ?? 1);
		const newCantidad = Number(payload.cantidad);
		const mismaReceta = existing.recetaId === payload.recetaId;

		if (mismaReceta && oldCantidad === newCantidad) {
			let categoriaId = payload.categoriaId;
			if (!categoriaId) {
				const [categoria] = await Categoria.findOrCreate({
					where: { nombre: "Sin categoría" },
					defaults: { descripcion: "Categoría generada automáticamente" },
				});
				categoriaId = categoria.id;
			}
			return this.repository.updateById(id, { ...payload, categoriaId });
		}

		if (mismaReceta) {
			// Misma receta, solo ajustar por delta
			for (const insumo of newReceta.insumos || []) {
				const ri = insumo.RecetaInsumo;
				const cantidadReq = Number(ri?.cantidadReq ?? 0);
				const oldTotal = Math.ceil(cantidadReq * oldCantidad);
				const newTotal = Math.ceil(cantidadReq * newCantidad);
				const delta = newTotal - oldTotal;

				if (delta === 0) continue;

				if (delta > 0) {
					if ((insumo.stockActual || 0) < delta) {
						throw new HttpError(
							400,
							`Stock insuficiente para "${insumo.nombre}": necesita ${delta} más, disponible ${insumo.stockActual}`,
						);
					}
					await insumo.update({
						stockActual: Math.max(0, (insumo.stockActual || 0) - delta),
					});
				} else {
					await insumo.update({
						stockActual: (insumo.stockActual || 0) + Math.abs(delta),
					});
				}
			}
		} else {
			// Receta diferente: restaurar stock antiguo y descontar nuevo
			const oldReceta = await this.repository.findRecipeWithInsumos(existing.recetaId);
			if (oldReceta) {
				for (const insumo of oldReceta.insumos || []) {
					const ri = insumo.RecetaInsumo;
					const cantidadReq = Number(ri?.cantidadReq ?? 0);
					const oldTotal = Math.ceil(cantidadReq * oldCantidad);
					await insumo.update({
						stockActual: (insumo.stockActual || 0) + oldTotal,
					});
				}
			}

			for (const insumo of newReceta.insumos || []) {
				const ri = insumo.RecetaInsumo;
				const cantidadReq = Number(ri?.cantidadReq ?? 0);
				const newTotal = Math.ceil(cantidadReq * newCantidad);

				if ((insumo.stockActual || 0) < newTotal) {
					throw new HttpError(
						400,
						`Stock insuficiente para "${insumo.nombre}": necesita ${newTotal}, disponible ${insumo.stockActual}`,
					);
				}
				await insumo.update({
					stockActual: Math.max(0, (insumo.stockActual || 0) - newTotal),
				});
			}
		}

		let categoriaId = payload.categoriaId;
		if (!categoriaId) {
			const [categoria] = await Categoria.findOrCreate({
				where: { nombre: "Sin categoría" },
				defaults: { descripcion: "Categoría generada automáticamente" },
			});
			categoriaId = categoria.id;
		}

		return this.repository.updateById(id, { ...payload, categoriaId });
	}
}

module.exports = ProductosService;
