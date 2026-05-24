const express = require("express");
const authenticate = require("../../middlewares/authenticate");
const PedidoController = require("./pedido.controller");

const router = express.Router();
const pedidoController = new PedidoController();

router.use(authenticate);

router.get("/", pedidoController.list);
router.get("/:id", pedidoController.getById);
router.post("/", pedidoController.create);
router.put("/:id", pedidoController.update);
router.delete("/:id", pedidoController.remove);

module.exports = router;
