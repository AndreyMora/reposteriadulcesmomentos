const BaseController = require("../_shared/crud/base.controller");
const ProductoService = require("./producto.service");

class ProductoController extends BaseController {
	constructor() {
		super(new ProductoService());
	}
}

module.exports = ProductoController;
