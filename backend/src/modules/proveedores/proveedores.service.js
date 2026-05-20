    const repository = require("./proveedores.repository");

    const list = async () => repository.findAll();

    const getById = async (id) =>
    repository.findById(id);

    const create = async (data) =>
    repository.create(data);

    const update = async (id, data) =>
    repository.update(id, data);

    const remove = async (id) =>
    repository.remove(id);

    module.exports = {
    list,
    getById,
    create,
    update,
    remove,
    };