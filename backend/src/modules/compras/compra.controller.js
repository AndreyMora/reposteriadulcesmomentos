const BaseController = require("../_shared/crud/base.controller");
const CompraService = require("./compra.service");

class CompraController extends BaseController {
    constructor() {
        super(new CompraService());
        this.create = this.create.bind(this);
    }

    async create(req, res, next) {
        try {
            // Extraemos el ID del usuario de la sesión actual (del token JWT)
            // de esta forma el frontend no tiene que mandarlo manualmente.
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

module.exports = CompraController;
