const BaseController = require("../_shared/crud/base.controller");
const PedidoService = require("./pedido.service");

class PedidoController extends BaseController {
	constructor() {
		super(new PedidoService());
		this.create = this.create.bind(this);
	}

	async create(req, res, next) {
		try {
			if (req.user && req.user.sub) {
				req.body.userId = req.user.sub;
			}

			const item = await this.service.create(req.body);
			res.status(201).json(item);
		} catch (error) {
			next(error);
		}
	}
}

module.exports = PedidoController;