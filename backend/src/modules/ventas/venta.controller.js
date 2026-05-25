const BaseController = require("../_shared/crud/base.controller");
const VentaService = require("./venta.service");

class VentaController extends BaseController {
    constructor() {
        super(new VentaService());
        this.create = this.create.bind(this);
    }

    async create(req, res, next) {
        try {
            const userId = req.user ? (req.user.sub || req.user.id) : null;
            const item = await this.service.create(req.body, userId);
            res.status(201).json(item);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = VentaController;