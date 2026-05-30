const BaseService = require("../_shared/crud/base.service");
const ProveedorRepository = require("./proveedor.repository");

class ProveedorService extends BaseService {
    constructor() {
        super(new ProveedorRepository());
    }
}

module.exports = ProveedorService;
