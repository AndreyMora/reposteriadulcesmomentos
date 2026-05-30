const BaseService = require("../_shared/crud/base.service");
const MetodoPagoRepository = require("./metodo-pago.repository");

class MetodoPagoService extends BaseService {
    constructor(){
        super(new MetodoPagoRepository());
    }

    async list() {
        // Enlist payment methods that are active
        return this.repository.findAll({
            where: { estado: 'activo' }
        });
    }
}

module.exports = MetodoPagoService;
