const BaseController = require("../_shared/crud/base.controller");
const MetodoPagoService = require("./metodo-pago.service");

class MetodoPagoController extends BaseController {
    constructor() {
        super(new MetodoPagoService());
    }
}

module.exports = MetodoPagoController;
