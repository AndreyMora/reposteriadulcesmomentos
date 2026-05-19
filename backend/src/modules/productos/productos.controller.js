const BaseController = require("../_shared/crud/base.controller");
const ProductosService = require("./productos.service");

class ProductosController extends BaseController {
	constructor() {
		super(new ProductosService());
	}
}

module.exports = ProductosController;
