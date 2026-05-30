const { Proveedor } = require("../../database/models");
const BaseRepository = require("../_shared/crud/base.repository");

class ProveedorRepository extends BaseRepository {
    constructor() {
        super(Proveedor);
    }

    findAll(options = {}) {
        return this.model.findAll({
            order: [["nombre", "ASC"]],
            ...options,
        });
    }
}

module.exports = ProveedorRepository;
