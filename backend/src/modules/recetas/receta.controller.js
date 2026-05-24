const BaseController = require("../_shared/crud/base.controller");
const RecetaService = require("./receta.service");

class RecetaController extends BaseController {
	constructor() {
		super(new RecetaService());
	}
}

module.exports = RecetaController;
