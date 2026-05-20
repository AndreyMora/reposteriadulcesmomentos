    const { Proveedor } = require("../../database/models");
 

    const findAll = async () => {
    return await Proveedor.findAll({
        order: [["nombre", "ASC"]],
    });
    };

    const findById = async (id) => {
    return await Proveedor.findByPk(id);
    };

    const create = async (data) => {
    return await Proveedor.create(data);
    };

    const update = async (id, data) => {
    const proveedor = await Proveedor.findByPk(id);
    if (!proveedor) throw new Error("Proveedor no encontrado");

    return await proveedor.update(data);
    };

    const remove = async (id) => {
    const proveedor = await Proveedor.findByPk(id);
    if (!proveedor) throw new Error("Proveedor no encontrado");

    return await proveedor.destroy();
    };

    module.exports = {
    findAll,
    findById,
    create,
    update,
    remove,
    };