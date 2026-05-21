const express = require("express");


const authenticate = require("../../middlewares/authenticate");
const authorize = require("../../middlewares/authorize");
const { allowSelf } = require("../../policies/overrides");
const cratedRouter = require("../_shared/crud/crud.router");
const ClienteController = require("./cliente.controller");

const router = express.Router();
const clienteController = new ClienteController();

router.use(authenticate);

router.get("/list-all", clienteController.list);
router.post("/create" , clienteController.create);
router.put("/update/:id", clienteController.update);
router.delete("/delete/:id", clienteController.remove);

const clienteCrudRouter = cratedRouter(clienteController, {
    list: [/*authorize("clientes.read")*/],
    getById: [/*authorize("clientes.read", { override: allowSelf("id") })*/],
    create: [/*authorize("clientes.create")*/],
    update: [/*authorize("clientes.update", { override: allowSelf("id") })*/],
    remove: [/*authorize("clientes.delete")*/],
})

router.use("/", clienteCrudRouter);

module.exports = router;