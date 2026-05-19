const BaseService = require("../_shared/crud/base.service");
const HttpError = require("../../utils/http-error");
const ProductosRepository = require("./productos.repository");
const { Receta, Categoria } = require("../../database/models");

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

		const receta = await Receta.findByPk(payload.recetaId);
		if (!receta) {
			throw new HttpError(400, "Receta no encontrada");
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
			categoriaId,
		});
	}
}

module.exports = ProductosService;
