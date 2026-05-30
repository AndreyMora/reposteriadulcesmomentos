const { MetodoPago } = require('../../database/models');
const BaseRepository = require('../_shared/crud/base.repository');

class MetodoPagoRepository extends BaseRepository {
    constructor(){
        super(MetodoPago);
    }
}

module.exports = MetodoPagoRepository;
