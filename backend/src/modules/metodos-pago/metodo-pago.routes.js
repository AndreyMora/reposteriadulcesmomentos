const express = require("express");
const authenticate = require("../../middlewares/authenticate");
const createCrudRouter = require("../_shared/crud/crud.router");
const MetodoPagoController = require("./metodo-pago.controller");

const router = express.Router();
const metodoPagoController = new MetodoPagoController();

router.use(authenticate);

router.get("/list-all", metodoPagoController.list);

const metodoPagoCrudRouter = createCrudRouter(metodoPagoController);
router.use("/", metodoPagoCrudRouter);

module.exports = router;
