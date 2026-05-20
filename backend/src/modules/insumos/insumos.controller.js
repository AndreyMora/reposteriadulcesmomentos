const BaseController = require("../_shared/crud/base.controller");
const InsumosService = require("./insumos.service");

class InsumosController extends BaseController {
	constructor() {
		super(new InsumosService());
		this.list = this.list.bind(this);
	}

	async list(req, res, next) {
		try {
		const items = await this.service.list(req.query);
		res.status(200).json(items);
		} catch (error) {
		console.error(error);
		next(error);
		}
	}
	}

module.exports = InsumosController;