const BaseController = require("../_shared/crud/base.controller");
const ProveedorService = require("./proveedor.service");

class ProveedorController extends BaseController {
    constructor() {
        super(new ProveedorService());
    }
}

module.exports = ProveedorController;
