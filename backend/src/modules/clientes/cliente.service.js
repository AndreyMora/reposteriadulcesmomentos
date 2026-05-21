const BaseService = require("../_shared/crud/base.service");
const HttpError = require("../../utils/http-error");
const ClienteRepository = require("./cliente.repository");

class ClienteService extends BaseService {
    constructor(){
        super(new ClienteRepository());
    }

    sanitize(cliente){
        const data = cliente.toJSON ? cliente.toJSON() : cliente;
        return data;
    }

    async create(payload){
        const existingCliente = await this.repository.findByTelefono(payload.telefono);
        if (existingCliente) {
            throw new HttpError(409, "telefono ya registrado");
        }

        const cliente = await this.repository.create({
            nombre: payload.nombre,
            apellido: payload.apellido,
            telefono: payload.telefono,
            direccion: payload.direccion,
        })

        return this.sanitize(cliente);
    }

    async list(){
        const clientes = await this.repository.findAll();
        return clientes.map((cliente) => this.sanitize(cliente));
    }

    async update(id, payload){
        const updatePayload = {
            nombre: payload.nombre,
            apellido: payload.apellido,
            telefono: payload.telefono,
            direccion: payload.direccion,
        }

        const cliente = await this.repository.updateById(id, updatePayload);
        if (!cliente) {
            throw new HttpError(404, "Resource not found");
        }
        return this.sanitize(cliente);
    }

    async remove(id){
        const cliente = await this.repository.deleteById(id);
        if (!cliente) {
            throw new HttpError(404, "Resource not found");
        }
        return cliente;
    }
}

module.exports = ClienteService;