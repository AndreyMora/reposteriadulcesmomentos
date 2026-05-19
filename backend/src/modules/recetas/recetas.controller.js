const BaseController = require("../_shared/crud/base.controller");
const RecetasService = require("./recetas.service");

class RecetasController extends BaseController {
	constructor() {
		super(new RecetasService());
	}
}

module.exports = RecetasController;
