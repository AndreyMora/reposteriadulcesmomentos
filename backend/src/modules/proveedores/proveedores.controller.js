    const service = require("./proveedores.service");

    const list = async (_req, res, next) => {
    try {
        const data = await service.list();
        res.json(data);
    } catch (error) {
        next(error);
    }
    };

    const create = async (req, res, next) => {
    try {
        const data = await service.create(req.body);
        res.status(201).json(data);
    } catch (error) {
        next(error);
    }
    };
        const getById = async (req, res, next) => {
    try {
        const data = await service.getById(req.params.id);
        res.json(data);
    } catch (error) {
        next(error);
    }
    };

    const update = async (req, res, next) => {
    try {
        const data = await service.update(
        req.params.id,
        req.body
        );
        res.json(data);
    } catch (error) {
        next(error);
    }
    };

    const remove = async (req, res, next) => {
    try {
        await service.remove(req.params.id);
        res.json({
        message: "Proveedor eliminado",
        });
    } catch (error) {
        next(error);
    }
    };

    module.exports = {
    list,
    create,
    update,
    remove,
    getById
    };