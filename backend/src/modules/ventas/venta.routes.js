const express = require("express");
const authenticate = require("../../middlewares/authenticate");
const createCrudRouter = require("../_shared/crud/crud.router");
const VentaController = require("./venta.controller");

const router = express.Router();
const ventaController = new VentaController();

router.use(authenticate);

router.get("/list-all", ventaController.list);

const ventaCrudRouter = createCrudRouter(ventaController);
router.use("/", ventaCrudRouter);

module.exports = router;