const { Cliente } = require('../../database/models');
const BaseRepository = require('../_shared/crud/base.repository');

class ClienteRepository extends BaseRepository {
    constructor(){
        super(Cliente);
    }

    create(payload){
        return this.model.create(payload);
    }

    findByTelefono(telefono){
        return this.model.findOne({where: {telefono}});
    }

    findAll(options = {}) {
        return this.model.findAll(options);
    }

    async updateById(id, payload, options = {}) {
        const entity = await this.model.findByPk(id, options);
        if (!entity) {
            return null;
        }
        await entity.update(payload);
        return entity;
    }

    async deleteById(id, options= {}){
        const entity = await this.model.findByPk(id, options);
        if (!entity) {
            return null;
        }
        await entity.destroy();
        return entity;
    }
}

module.exports = ClienteRepository;
